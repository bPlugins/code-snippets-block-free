/**
 * Demos page: links to the live demo pages on bblockswp.com. They open in a new
 * tab; nothing is loaded from that site inside the WordPress admin.
 */
import { __ } from '@wordpress/i18n';

const DemosPage = ( { allBlocks = [], layouts = [] } ) => (
	<div className="csbDemosPage">
		<header className="csbDemosHero">
			<h2>{ __( 'Live demos', 'code-snippets-block' ) }</h2>
			<p>
				{ __(
					'Each demo opens on bblockswp.com in a new tab.',
					'code-snippets-block'
				) }
			</p>
		</header>

		<div className="csbBlockGrid">
			{ allBlocks
				.filter( ( block ) => block.demo )
				.map( ( block ) => (
					<a
						key={ block.name }
						className={ `csbBlockCard csbDemoCard ${
							block.inPro ? 'isPro' : 'isFree'
						}` }
						href={ block.demo }
						target="_blank"
						rel="noopener noreferrer"
					>
						<span className="csbBlockCardIcon" aria-hidden="true">
							{ block.icon }
						</span>
						<span className="csbBlockCardTitle">
							{ block.title }
						</span>
						<span className="csbBlockCardMeta">
							{ block.inPro
								? __( 'Pro block', 'code-snippets-block' )
								: layouts.join( ' · ' ) }
						</span>
						<span className="csbBlockCardLink">
							{ __( 'Open live demo', 'code-snippets-block' ) } ↗
						</span>
					</a>
				) ) }
		</div>
	</div>
);

export default DemosPage;
