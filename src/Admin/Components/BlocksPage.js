/**
 * Blocks page: the block this plugin provides, and the blocks of the separate
 * Pro plugin with a link to each live demo. Nothing here can be switched on,
 * because those blocks are not part of this plugin.
 */
import { __ } from '@wordpress/i18n';

export const BlockCard = ( { block } ) => (
	<div className={ `csbBlockCard ${ block.inPro ? 'isPro' : 'isFree' }` }>
		<span className="csbBlockCardIcon" aria-hidden="true">
			{ block.icon }
		</span>

		<span className="csbBlockCardTitle">{ block.title }</span>

		<span className="csbBlockCardMeta">
			{ block.inPro
				? __( 'Available in Pro', 'code-snippets-block' )
				: __( 'Included', 'code-snippets-block' ) }
		</span>

		{ block.demo && (
			<a
				className="csbBlockCardLink"
				href={ block.demo }
				target="_blank"
				rel="noopener noreferrer"
			>
				{ __( 'Live demo', 'code-snippets-block' ) } ↗
			</a>
		) }
	</div>
);

const BlocksPage = ( { allBlocks = [], pages = {} } ) => {
	const included = allBlocks.filter( ( b ) => ! b.inPro );
	const pro = allBlocks.filter( ( b ) => b.inPro );

	return (
		<div className="csbBlocksPage">
			<h2>{ __( 'Included block', 'code-snippets-block' ) }</h2>
			<div className="csbBlockGrid">
				{ included.map( ( block ) => (
					<BlockCard key={ block.name } block={ block } />
				) ) }
			</div>

			{ pro.length > 0 && (
				<>
					<h2>
						{ __(
							'More blocks in Code Snippets Block Pro',
							'code-snippets-block'
						) }
					</h2>
					<p className="csbBlocksNote">
						{ __(
							'These blocks are part of the separate Pro plugin and are not included here.',
							'code-snippets-block'
						) }{ ' ' }
						{ pages.landing && (
							<a
								href={ pages.landing }
								target="_blank"
								rel="noopener noreferrer"
							>
								{ __( 'Learn more', 'code-snippets-block' ) } ↗
							</a>
						) }
					</p>
					<div className="csbBlockGrid">
						{ pro.map( ( block ) => (
							<BlockCard key={ block.name } block={ block } />
						) ) }
					</div>
				</>
			) }
		</div>
	);
};

export default BlocksPage;
