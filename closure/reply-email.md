Subject: Re: [WordPress Plugin Directory] code-snippets-block — closed (GUIDELINES LIC-SRC-ACT 4Dec26)

Hello Plugins Team,

Thank you for the review. Version 1.1.9 is in SVN (trunk and tags/1.1.9) and addresses every point:

- Trialware: the analytics module, csbIsPremium() and all license checks are removed. The plugin has no license screen and nothing locked. Blocks of our separate Pro plugin are only listed on the dashboard with a link, without any switch.
- Source code: all sources are in /src. The shared bpl-tools library is public at https://github.com/bPlugins/bpl-tools/tree/v2.0.1, and the readme ("Source Code & Build") explains how to build.
- highlight.js is updated to 11.12.0 (latest).
- Remote files: the demo images and the logo now ship with the plugin.
- External services: every service is documented under "External services" with what is sent, when, and Terms/Privacy links. Buy buttons and demos are plain links that open in a new tab, and Google Fonts load only while the "Load Google Fonts" setting is on (off on new sites).
- The public analytics collector is removed.
- The plugin header declares "Requires PHP: 7.4". Activation prints nothing and contacts no server.

We tested the plugin with WP_DEBUG on (activation, editor, front end, shortcode and dashboard) and ran Plugin Check with no errors.

Best regards,
bPlugins
