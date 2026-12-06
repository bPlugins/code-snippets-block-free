import { useEffect, useRef } from '@wordpress/element';
import { RichText, useBlockProps } from '@wordpress/block-editor';

// Settings Components
import { tabController } from '../../../../bpl-tools/utils/functions';
import { withSelect } from '@wordpress/data';
import Settings from './Settings';
import Style from './Style';

import MainArea from './MainArea';
import FrontShortCode from '../../shortcode/FrontendShortCode';

const Edit = ( props ) => {
	const {
		attributes,
		setAttributes,
		device,
		clientId,
		isSelected,
		postType,
		postId,
	} = props;
	const { code, headerPart } = attributes;

	const isFirstLoad = useRef( true );

	useEffect( () => {
		if ( isFirstLoad.current && headerPart === false ) {
			setAttributes( { headerPart: true } );
		}
		isFirstLoad.current = false;
	}, [ headerPart, setAttributes ] );

	useEffect( () => {
		if ( clientId ) {
			setAttributes( { cId: clientId.substring( 0, 10 ) } );
		}
	}, [ clientId, setAttributes ] ); // Set & Update clientId to cId
	useEffect( () => tabController(), [ isSelected ] );
	const id = `bhcCodeHighlight-${ clientId }`;

	const codes = `<!DOCTYPE html>
<html>
<body>
  <script>
    console.log("Hello World!");
  </script>
</body>
</html>
`;

	return (
		<>
			<Settings
				attributes={ attributes }
				device={ device }
				setAttributes={ setAttributes }
			/>

			<div { ...useBlockProps() } id={ id }>
				<Style attributes={ attributes } id={ id } />

				<div>
					{ postType === 'bch_block' && (
						<FrontShortCode
							shortCode={ `[csb_code id=${ postId }]` }
						/>
					) }
					{ ! code ? (
						<div className="bhcCodeHighlight">
							<MainArea
								attributes={ attributes }
								setAttributes={ setAttributes }
								codeContent={ codes }
							/>
						</div>
					) : (
						<div className="bhcCodeHighlight">
							<MainArea
								attributes={ attributes }
								setAttributes={ setAttributes }
								codeContent={ code }
							/>
						</div>
					) }
					{ attributes?.outputOption && (
						<div className="csb-output">
							<h4 className="csb-output-title">Output :</h4>
							<div className="output-content">
								<RichText
									tagName="div"
									className="csb-output-content"
									value={ attributes.outputText }
									onChange={ ( value ) =>
										setAttributes( { outputText: value } )
									}
								/>
							</div>
						</div>
					) }
				</div>
			</div>
		</>
	);
};
export default withSelect( ( select ) => {
	const editorSelect = select( 'core/editor' );
	return {
		device:
			editorSelect && editorSelect.getDeviceType
				? editorSelect.getDeviceType()?.toLowerCase()
				: 'desktop',
		postType:
			editorSelect && editorSelect.getCurrentPostType
				? editorSelect.getCurrentPostType()
				: '',
		postId:
			editorSelect && editorSelect.getCurrentPostId
				? editorSelect.getCurrentPostId()
				: 0,
	};
} )( Edit );
