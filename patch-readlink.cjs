"use strict";

/**
 * Workaround for a Node.js v24 regression on Windows where `fs.readlink`
 * on a regular (non-symlink) file throws `EISDIR` instead of the expected
 * `EINVAL`. Next.js's dependency tracer (@vercel/nft) and other tools only
 * treat `EINVAL`/`ENOENT`/`UV_ENOENT` as "not a symlink", so the bogus
 * `EISDIR` crashes `next build` during page-data collection.
 *
 * This shim normalises that one bogus error back to `EINVAL`. It is a no-op
 * on Node versions / platforms that behave correctly, and harmless on Linux
 * (e.g. Vercel build environment).
 */

const fs = require("fs");

function normalize(err, path) {
  if (err && err.code === "EISDIR" && err.syscall === "readlink") {
    const e = new Error(`EINVAL: invalid argument, readlink '${path}'`);
    e.code = "EINVAL";
    e.errno = -4071;
    e.syscall = "readlink";
    e.path = path;
    return e;
  }
  return err;
}

const readlinkSync = fs.readlinkSync;
fs.readlinkSync = function (path, options) {
  try {
    return readlinkSync.call(fs, path, options);
  } catch (err) {
    throw normalize(err, path);
  }
};

const readlink = fs.readlink;
fs.readlink = function (...args) {
  const path = args[0];
  const cb = args[args.length - 1];
  if (typeof cb === "function") {
    args[args.length - 1] = function (err, ...rest) {
      cb(err ? normalize(err, path) : err, ...rest);
    };
  }
  return readlink.apply(fs, args);
};

if (fs.promises && fs.promises.readlink) {
  const promisesReadlink = fs.promises.readlink.bind(fs.promises);
  fs.promises.readlink = function (path, options) {
    return promisesReadlink(path, options).catch((err) => {
      throw normalize(err, path);
    });
  };
}
