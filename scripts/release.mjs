import { mkdtemp, rm, rmdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const root = new URL('../', import.meta.url);
const dist = new URL('../dist/', import.meta.url);
const branch = 'refs/heads/gh-pages';
const remoteBranch = 'refs/remotes/origin/gh-pages';

function git(args, options = {}) {
  const result = Bun.spawnSync(['git', ...args], {
    cwd: Bun.fileURLToPath(options.cwd ?? root),
    env: options.env ?? process.env,
    stderr: 'inherit',
  });
  const succeeded = result.success;
  if (!succeeded) {
    throw new Error(`git ${args[0]} exited with code ${result.exitCode}`);
  }
  return result.stdout.toString().trim();
}

function lookup(ref) {
  return git(['for-each-ref', '--format=%(objectname)', ref]);
}

function checkReleaseWorktree() {
  const worktrees = git(['worktree', 'list', '--porcelain']).split(/\r?\n/);
  const isCheckedOut = worktrees.includes(`branch ${branch}`);
  if (isCheckedOut) {
    throw new Error('Switch any worktree on gh-pages to another branch before preparing a release.');
  }
}

async function makeTree() {
  const gitDir = git(['rev-parse', '--absolute-git-dir']);
  const scratch = await mkdtemp(join(tmpdir(), 'aiddbrain-release-'));
  const index = join(scratch, 'index');
  const args = ['--git-dir=' + gitDir, '--work-tree=' + Bun.fileURLToPath(dist), '-c', 'core.autocrlf=false'];
  const options = { cwd: dist, env: { ...process.env, GIT_INDEX_FILE: index } };
  try {
    git([...args, 'add', '--all', '--force', '--', '.'], options);
    return git([...args, 'write-tree'], options);
  } finally {
    await rm(index, { force: true });
    await rm(index + '.lock', { force: true });
    await rmdir(scratch);
  }
}

function updatePages(tree) {
  const local = lookup(branch);
  const parent = local || lookup(remoteBranch);
  const isUnchanged = parent && git(['rev-parse', `${parent}^{tree}`]) === tree;
  let commit = parent;
  if (!isUnchanged) {
    const parents = parent ? ['-p', parent] : [];
    commit = git(['commit-tree', tree, ...parents, '-m', 'chore: prepare AIDDbrain for GitHub Pages']);
  }
  checkReleaseWorktree();
  git(['update-ref', branch, commit, local]);
  console.log(`gh-pages is ready at ${commit.slice(0, 7)}.`);
}

const hasOutput = await Bun.file(new URL('index.html', dist)).exists() &&
  await Bun.file(new URL('.nojekyll', dist)).exists();
if (!hasOutput) {
  throw new Error('Run bun run release to build and verify the site before preparing gh-pages.');
}
checkReleaseWorktree();
updatePages(await makeTree());
