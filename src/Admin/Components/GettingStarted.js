import { useState } from 'react';
import { __ } from '@wordpress/i18n';
import { createInterpolateElement } from '@wordpress/element';

import '../../../../bpl-tools/Admin/Welcome/GettingStarted/style.scss';

// The only markup a step text may hold.
const BODY_TAGS = { code: <code />, strong: <strong /> };

/**
 * The "Getting Started" card of the Welcome page: this plugin's own copy of bpl-tools'
 * Admin/Welcome/GettingStarted, with the same markup and stylesheet.
 *
 * bpl-tools prints the text of a step as raw HTML. These texts can be translated, so a translation
 * could have put any markup into the page. Here only <code> and <strong> become elements; everything
 * else is shown as text.
 *
 * @param {Object}   props
 * @param {Object[]} props.tabs  [{key, label, icon, steps: [{num, title, body, link?: {url, label}}]}]
 * @param {Object}   props.pages {docs?} address of "Read Documentation".
 */
const GettingStarted = ( { tabs = [], pages } ) => {
	const [ active, setActive ] = useState( 0 );

	if ( ! tabs?.length ) {
		return null;
	}

	const docsUrl = pages?.docs || 'https://bplugins.com/docs/';

	return (
		<div className="bPlDashboardGettingStarted bPlDashboardCard">
			<div className="header">
				<h2>{ __( 'Getting Started', 'code-snippets-block' ) }</h2>
				<p>
					{ __(
						"Pick how you'd like to start with the plugin - the steps below adapt to your workflow.",
						'code-snippets-block'
					) }
				</p>
			</div>

			<div className="tabsNav" role="tablist">
				{ tabs.map( ( tab, index ) => (
					<button
						key={ tab.key }
						type="button"
						role="tab"
						aria-selected={ active === index }
						className={ `tab ${
							active === index ? 'isActive' : ''
						}` }
						onClick={ () => setActive( index ) }
					>
						{ tab.icon && (
							<span className="tabIcon">{ tab.icon }</span>
						) }
						<span>{ tab.label }</span>
					</button>
				) ) }
			</div>

			<div className="tabsViewport">
				<div
					className="tabsTrack"
					style={ { transform: `translateX(-${ active * 100 }%)` } }
				>
					{ tabs.map( ( tab ) => (
						<div
							key={ tab.key }
							className="tabPanel"
							role="tabpanel"
							aria-hidden={ tabs[ active ].key !== tab.key }
						>
							<div className="steps">
								{ tab.steps.map( ( step ) => (
									<div key={ step.num } className="step">
										<span className="stepNum">
											{ step.num }
										</span>

										<div className="stepBody">
											<h3>{ step.title }</h3>
											<p>
												{ createInterpolateElement(
													step.body,
													BODY_TAGS
												) }
											</p>
											{ step.link && (
												<a
													className="stepLink"
													href={ step.link.url }
												>
													{ step.link.label } →
												</a>
											) }
										</div>
									</div>
								) ) }
							</div>
						</div>
					) ) }
				</div>
			</div>

			<div className="docs">
				<div>
					<h3>
						{ __(
							'Read the Full Documentation',
							'code-snippets-block'
						) }
					</h3>
					<p>
						{ __(
							'Browse guides, settings reference, and examples for every feature.',
							'code-snippets-block'
						) }
					</p>
				</div>

				<div className="docsActions">
					<a
						className="docsBtn"
						href={ docsUrl }
						target="_blank"
						rel="noopener noreferrer"
					>
						{ __( 'Read Documentation →', 'code-snippets-block' ) }
					</a>
				</div>
			</div>
		</div>
	);
};

export default GettingStarted;
