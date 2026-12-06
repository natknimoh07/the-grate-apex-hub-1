// Expo's standard bundler settings, plus one change: every module's id is made from its
// file path, so adding or removing a file does not renumber every other module. With
// numbered ids, any change renamed every script and learners downloaded the whole app
// again after each update (owner, 2026-12-06). See scripts/split-common-chunk.cjs.
const { getDefaultConfig } = require('expo/metro-config');
const { createStablePathIdFactory } = require('./scripts/split-common-chunk.cjs');

const config = getDefaultConfig(__dirname);

config.serializer = {
  ...config.serializer,
  createModuleIdFactory: createStablePathIdFactory(__dirname),
};

module.exports = config;
