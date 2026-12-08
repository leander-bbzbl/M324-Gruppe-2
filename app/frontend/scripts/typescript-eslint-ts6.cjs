const Module = require('module');
const path = require('path');

const typescript6 = require.resolve('@typescript/typescript6');
const resolveFilename = Module._resolveFilename;

function usesTypescript6(filename) {
  return (
    filename.includes(`${path.sep}typescript-eslint${path.sep}`) ||
    filename.includes(`${path.sep}@typescript-eslint${path.sep}`) ||
    filename.includes(`${path.sep}ts-api-utils${path.sep}`)
  );
}

Module._resolveFilename = function (request, parent, isMain, options) {
  if (
    request === 'typescript' &&
    parent &&
    typeof parent.filename === 'string' &&
    usesTypescript6(parent.filename)
  ) {
    return typescript6;
  }

  return resolveFilename.call(this, request, parent, isMain, options);
};
