import { Button, ToolbarItem } from '@wordpress/components';
import './style.scss';

/** The theme buttons in the block toolbar. ToolbarItem makes them reachable with the arrow keys. */
const ThemeSwitcher = ( {
	themes = [],
	value = 'default',
	onChange = () => {},
} ) => (
	<div className="csbch-theme-picker" style={ { display: 'flex' } }>
		{ themes.map( ( theme ) => (
			<ToolbarItem
				key={ theme.value }
				as={ Button }
				className={ `csbch-theme-picker-btn ${
					value === theme.value ? 'active' : ''
				}` }
				onClick={ () => onChange( theme.value ) }
			>
				<span>{ theme.label }</span>
			</ToolbarItem>
		) ) }
	</div>
);

export default ThemeSwitcher;
