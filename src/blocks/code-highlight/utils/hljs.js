/**
 * highlight.js with only the languages the block offers, plus the line-number plugin.
 *
 * The full package holds more than 190 languages (about 300 KB gzipped on every page with the block).
 *
 * Never remove a language: saved snippets use them. A language added to `languageOpt` in options.js
 * must be registered here too, or its code stays uncolored.
 *
 * package.json pins highlight.js to 11.12.0 on purpose. 11.13.0 colors existing snippets differently
 * (seen in CSS, SCSS and HTTP with a JSON body). Before an update, compare old snippets.
 */
import hljs from 'highlight.js/lib/core';

import xml from 'highlight.js/lib/languages/xml';
import css from 'highlight.js/lib/languages/css';
import scss from 'highlight.js/lib/languages/scss';
import less from 'highlight.js/lib/languages/less';
import javascript from 'highlight.js/lib/languages/javascript';
import typescript from 'highlight.js/lib/languages/typescript';
import php from 'highlight.js/lib/languages/php';
import ruby from 'highlight.js/lib/languages/ruby';
import json from 'highlight.js/lib/languages/json';
import http from 'highlight.js/lib/languages/http';
import rust from 'highlight.js/lib/languages/rust';
import dart from 'highlight.js/lib/languages/dart';
import java from 'highlight.js/lib/languages/java';
import sql from 'highlight.js/lib/languages/sql';
import go from 'highlight.js/lib/languages/go';
import kotlin from 'highlight.js/lib/languages/kotlin';
import julia from 'highlight.js/lib/languages/julia';
import python from 'highlight.js/lib/languages/python';
import swift from 'highlight.js/lib/languages/swift';
import scala from 'highlight.js/lib/languages/scala';
import haskell from 'highlight.js/lib/languages/haskell';
import perl from 'highlight.js/lib/languages/perl';
import c from 'highlight.js/lib/languages/c';
import cpp from 'highlight.js/lib/languages/cpp';

// Not in the picker, but used inside the languages above: GraphQL in JavaScript and TypeScript
// templates, Markdown in Dart comments, Mojolicious in Perl.
import graphql from 'highlight.js/lib/languages/graphql';
import markdown from 'highlight.js/lib/languages/markdown';
import mojolicious from 'highlight.js/lib/languages/mojolicious';

// xml also covers html; the picker's other values (typeScript, Json) match without regard to case.
const languages = {
	xml,
	css,
	scss,
	less,
	javascript,
	typescript,
	php,
	ruby,
	json,
	http,
	rust,
	dart,
	java,
	sql,
	go,
	kotlin,
	julia,
	python,
	swift,
	scala,
	haskell,
	perl,
	c,
	cpp,
	graphql,
	markdown,
	mojolicious,
};

Object.keys( languages ).forEach( ( name ) =>
	hljs.registerLanguage( name, languages[ name ] )
);

// The line-number plugin adds its functions to window.hljs when it loads, so ours has to be there
// first; that is why it is a require() and not an import, which would run before this line.
const otherHljs = window.hljs;
window.hljs = hljs;
require( 'highlightjs-line-numbers.js' );

// A theme's or another plugin's highlight.js goes back in place. Without one, ours stays: up to
// 1.1.9 the block loaded a global hljs, and custom scripts on a site may use it.
if ( otherHljs ) {
	window.hljs = otherHljs;
}

export default hljs;
