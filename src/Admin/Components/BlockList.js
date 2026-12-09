import { useState } from 'react';

// Only the stylesheets of bpl-tools' Blocks page and card are reused, so the
// list looks the same. Their components are not: they draw an on/off switch
// on every block, and on blocks of the Pro plugin that switch is disabled,
// which reads as a locked feature. This plugin has one block, which is always
// on, so there is nothing to switch.
import '../../../../bpl-tools/Admin/Blocks/style.scss';
import '../../../../bpl-tools/Admin/Blocks/card.scss';
import {
	closeIcon,
	demoIcon,
	searchIcon,
} from '../../../../bpl-tools/utils/icons';

const published = ( blocks = [] ) =>
	blocks.filter( ( b ) => 'published' === b.status || ! b.status );

/**
 * One row: icon, title, demo link and a badge. "Included" for the block in
 * this plugin; "Pro" and a link to the Pricing page for a block that is only
 * in the separate Pro plugin.
 */
const BlockItem = ( { block, isLinks = true } ) => {
	const { title, icon, demo } = block;
	const isPro = !! block.pro;

	return (
		<div className="block">
			<div className="icon">{ icon }</div>

			<div className="name">
				<p className="blockTitle">{ title }</p>
				{ isPro && <a href="#/pricing">Get Pro</a> }
			</div>

			{ isLinks && demo && (
				<a
					className="actionBtn"
					href={ demo }
					target="_blank"
					rel="noopener noreferrer"
					aria-label={ `${ title } demo` }
				>
					{ demoIcon }
				</a>
			) }

			{ isPro ? (
				<p className="blockBadge blockProBadge">Pro</p>
			) : (
				<p className="blockBadge blockRequiredBadge">Included</p>
			) }
		</div>
	);
};

/** The "Blocks" page. */
export const BlocksPage = ( { allBlocks } ) => {
	const [ searchTerm, setSearchTerm ] = useState( '' );

	const term = searchTerm.toLowerCase();
	const blocks = published( allBlocks ).filter( ( b ) =>
		b.title?.toLowerCase().includes( term )
	);

	return (
		<div className="bPlDashboardBlocks">
			<div className="blocksTop">
				<h2>All Blocks</h2>

				<div className="blocksSearch">
					{ searchIcon }

					<input
						type="text"
						placeholder="Search..."
						value={ searchTerm }
						onChange={ ( e ) => setSearchTerm( e.target.value ) }
						className="search-input"
					/>

					{ searchTerm && (
						<span
							role="button"
							tabIndex={ 0 }
							aria-label="Clear search"
							onClick={ () => setSearchTerm( '' ) }
							onKeyDown={ ( e ) =>
								'Enter' === e.key && setSearchTerm( '' )
							}
						>
							{ closeIcon }
						</span>
					) }
				</div>
			</div>

			<p className="csbBlocksNote">
				This plugin contains the Code Snippets block. The blocks marked
				Pro are part of the separate Code Snippets Block Pro plugin and
				are not included here.
			</p>

			{ ! blocks.length ? (
				<h3 className="noBlocksFound">
					No blocks found matching your search...
				</h3>
			) : (
				<div className="blocksContent">
					<div className="dashboardBlocks">
						{ blocks.map( ( block ) => (
							<BlockItem key={ block.name } block={ block } />
						) ) }
					</div>
				</div>
			) }
		</div>
	);
};

/** The "Blocks" card on the Welcome page: the first nine blocks. */
export const BlocksCard = ( { allBlocks, seeAllLink = '#/blocks' } ) => {
	const blocks = published( allBlocks );

	if ( ! blocks.length ) {
		return null;
	}

	return (
		<div className="bPlDashboardBlocksCard bPlDashboardCard">
			<div className="blocksCardHeader">
				<h3>Blocks</h3>

				<a href={ seeAllLink }>View All</a>
			</div>

			<div className="dashboardBlocks">
				{ blocks.slice( 0, 9 ).map( ( block ) => (
					<BlockItem
						key={ block.name }
						block={ block }
						isLinks={ false }
					/>
				) ) }
			</div>
		</div>
	);
};
