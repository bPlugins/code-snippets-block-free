import { Button, Tooltip } from '@wordpress/components';
import './style.scss';

/** The theme buttons in the block toolbar. */
const ThemeSwitcher = ( {
	themes = [],
	isTooltip = false,
	value = 'default',
	onChange = () => {},
} ) => (
	<div className="csbch-theme-picker" style={ { display: 'flex' } }>
		{ themes.map( ( theme ) => (
			<Tooltip
				key={ theme.value }
				text={ isTooltip ? theme.tooltip : null }
			>
				<Button
					className={ `csbch-theme-picker-btn ${
						value === theme.value ? 'active' : ''
					}` }
					onClick={ () => onChange( theme.value ) }
				>
					<span>{ theme.label }</span>
				</Button>
			</Tooltip>
		) ) }
	</div>
);

export default ThemeSwitcher;
