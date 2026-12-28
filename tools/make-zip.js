/**
 * Builds the release zip (code-snippets-block.zip) from the files and folders in
 * SHIPPED, leaving out what .distignore excludes inside them. Everything else
 * in the plugin folder is only in the public GitHub repository, and a new file
 * or folder stays out of the zip until it is added to SHIPPED.
 *
 * A zip made by hand, and `wp-scripts plugin-zip`, both ignore .distignore,
 * so dev files (tools, src, package.json …) ended up in the release even
 * though readme.txt says they are only in the GitHub repository.
 *
 * .distignore rules, one per line (# starts a comment):
 *   name          a file or folder with this name, at any depth
 *   *.ext         any file whose name matches the wildcard
 *   dir/file.ext  this exact path from the plugin root
 *
 * Usage (from the plugin folder, after a production build):
 *   node tools/make-zip.js
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');

const root = path.resolve(__dirname, '..');
const slug = 'code-snippets-block';
const zipPath = path.join(root, `${slug}.zip`);

// assets/image is not here: the build copies the images it needs to build/images.
const SHIPPED = [
	'build',
	'includes',
	'languages',
	'code-snippets-block.php',
	'readme.txt',
	'changelog.txt',
	'licenses.txt',
	'uninstall.php',
];

// Every one of them has to be in the release, so without one no zip is made.
const missing = SHIPPED.filter(name => !fs.existsSync(path.join(root, name)));

if (missing.length) {
	throw new Error(`Missing from the plugin folder: ${missing.join(', ')}`);
}

const rules = fs.readFileSync(path.join(root, '.distignore'), 'utf8')
	.split(/\r?\n/)
	.map(line => line.trim())
	.filter(line => line && !line.startsWith('#'));

const toRegExp = glob => new RegExp('^' + glob.split('*').map(part => part.replace(/[.+?^${}()|[\]\\]/g, '\\$&')).join('[^/]*') + '$');

const matchers = rules.map(rule => {
	const clean = rule.replace(/^\/+|\/+$/g, '');
	const re = toRegExp(clean);

	return clean.includes('/')
		? rel => re.test(rel) || rel.startsWith(clean + '/')
		: rel => rel.split('/').some(segment => re.test(segment));
});

const ignored = rel => matchers.some(match => match(rel));

const files = [];
const walk = dir => {
	for (const entry of fs.readdirSync(path.join(root, dir), { withFileTypes: true })) {
		const rel = dir ? `${dir}/${entry.name}` : entry.name;

		if (!dir && !SHIPPED.includes(entry.name)) continue;
		if (ignored(rel)) continue;

		if (entry.isDirectory()) walk(rel);
		else if (entry.isFile()) files.push(rel);
	}
};
walk('');

// Copied into <tmp>/<slug>/ first, so the zip holds one top-level folder.
const stage = fs.mkdtempSync(path.join(os.tmpdir(), `${slug}-zip-`));

try {
	for (const rel of files) {
		const target = path.join(stage, slug, rel);
		fs.mkdirSync(path.dirname(target), { recursive: true });
		fs.copyFileSync(path.join(root, rel), target);
	}

	fs.rmSync(zipPath, { force: true });

	if ('win32' === process.platform) {
		// Windows 10+ ships bsdtar; -a picks the zip format from the extension.
		execFileSync(path.join(process.env.SystemRoot || 'C:\\Windows', 'System32', 'tar.exe'), ['-a', '-c', '-f', zipPath, '-C', stage, slug]);
	} else {
		execFileSync('zip', ['-r', '-q', zipPath, slug], { cwd: stage });
	}
} finally {
	fs.rmSync(stage, { recursive: true, force: true });
}

const top = [...new Set(files.map(rel => rel.split('/')[0]))].sort();
// eslint-disable-next-line no-console
console.log(`${path.basename(zipPath)}: ${files.length} files\n  ${top.join('\n  ')}`);
