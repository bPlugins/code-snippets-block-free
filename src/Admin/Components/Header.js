import { useState, cloneElement, isValidElement, Children } from 'react';
import { __ } from '@wordpress/i18n';
import Button from '../../../../bpl-tools/Components/Button/Button';
import { upgradeProIcon } from '../../../../bpl-tools/Admin/utils/icons';

import '../../../../bpl-tools/Admin/Header/style.scss';

/**
 * Plugin-owned copy of bpl-tools/Admin/Header (v2.0.1) for the free plugin.
 * bpl-tools picks its buttons with an isPremium prop. This copy has no such
 * prop: it always shows what the free plugin showed before, the "Our Plugins"
 * link and the "Upgrade Pro" button. Same markup and stylesheet as bpl-tools.
 *
 * @param {Object}  props
 * @param {string}  props.name                - Plugin name, shown as <h1>
 * @param {string}  props.version             - Version, shown as v{version}
 * @param {Object}  [props.media]             - {logo?} plugin logo URL
 * @param {boolean} [props.displayOurPlugins] - Shows the "Our Plugins" link
 * @param {Element} [props.children]          - The nav links
 */
const Header = ( props ) => {
	const { name, media, version, displayOurPlugins, children } = props;
	const { logo } = media || {};
	const [ isNavOpen, setIsNavOpen ] = useState( false );

	// Adds the 'open' class to the nav child and closes the menu on a link click.
	const enhancedChildren = Children.map( children, ( child ) => {
		if ( ! isValidElement( child ) ) {
			return child;
		}
		const cls = child.props.className || '';
		if ( ! cls.includes( 'bPlDashboardNav' ) ) {
			return child;
		}
		return cloneElement( child, {
			className: `${ cls }${ isNavOpen ? ' open' : '' }`,
			onClick: ( e ) => {
				child.props.onClick?.( e );
				setIsNavOpen( false );
			},
		} );
	} );

	return (
		<div className="bPlDashboardHeader">
			<div className="pluginInfo" wrap={ true }>
				{ logo && (
					<img
						src={ logo }
						alt={
							name ||
							__( 'Plugin from bPlugins', 'code-snippets-block' )
						}
					/>
				) }
				{ name && <h1>{ name }</h1> }
				{ version && <div className="pluginVersion">v{ version }</div> }
			</div>

			<button
				className={ `bplHamburger${ isNavOpen ? ' open' : '' }` }
				onClick={ () => setIsNavOpen( ( v ) => ! v ) }
				aria-label={ __( 'Toggle navigation', 'code-snippets-block' ) }
				aria-expanded={ isNavOpen }
			>
				<span />
				<span />
				<span />
			</button>

			{ enhancedChildren }

			<div className="navButtons">
				{ displayOurPlugins && (
					<a className="linkButton" href="#our-plugins">
						{ __( 'Our Plugins', 'code-snippets-block' ) }
					</a>
				) }

				<Button className="upgrade" href="#pricing">
					{ upgradeProIcon }
					{ __( 'Upgrade Pro', 'code-snippets-block' ) }
				</Button>
			</div>
		</div>
	);
};
export default Header;
