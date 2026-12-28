import { cls } from '../../../blocks/code-highlight/utils/classes';

const HeaderTwo = ( { attributes } ) => {
	const { language } = attributes;

	return (
		<div className={ cls( 'csbch-header-one', 'headerOne' ) }>
			<span
				className={ `${ cls( 'csbch-header', 'code-header' ) } ${ cls(
					'csbch-header-two',
					'headerTwo'
				) }` }
			>
				<span className={ cls( 'csbch-header-text', 'bchHeaderText' ) }>
					{ language }
				</span>
			</span>
		</div>
	);
};

export default HeaderTwo;
