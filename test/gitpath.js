const assert = require('assert');
const GitPath = require('../lib/gitpath');

const path = '@gitlab/estevan.hammer/gitrowsdatabase/data/thing.json';
const url = 'https://gitlab.com/estevan.hammer/gitrowsdatabase/-/blob/master/data/thing.json';

assert.strictEqual(GitPath.parse(path).owner, 'estevan.hammer');
assert.strictEqual(GitPath.toUrl(path), url);
assert.strictEqual(GitPath.fromUrl(url), path);

for (const separator of [':', '#']) {
    const parsed = GitPath.parse('@github/my-org/my.repo' + separator + 'dev-1/data/file.csv');
    assert.strictEqual(parsed.valid, true);
    assert.strictEqual(parsed.repo, 'my.repo');
    assert.strictEqual(parsed.branch, 'dev-1');
    assert.strictEqual(parsed.path, 'data/file.csv');
}

const relative = GitPath.parse('./data/thing.json');
assert.strictEqual(relative.owner, undefined);
assert.strictEqual(relative.path, 'data/thing.json');

const branchUrl = url.replace('/master/', '/develop/');
assert.strictEqual(GitPath.toUrl(GitPath.fromUrl(branchUrl)), branchUrl);
