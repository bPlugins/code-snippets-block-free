import { __ } from '@wordpress/i18n';
import { useState } from '@wordpress/element';
import { BlockControls, InspectorControls } from '@wordpress/block-editor';
import {
	PanelBody,
	PanelRow,
	RangeControl,
	SelectControl,
	TabPanel,
	TextareaControl,
	ToggleControl,
	__experimentalUnitControl as UnitControl,
} from '@wordpress/components';
import Select from 'react-select';
// Settings Components
import {
	tabController,
	updateData,
} from '../../../../bpl-tools/utils/functions';
import {
	align,
	buttonList,
	generalStyleTabs,
	headerThemes,
	languageOpt,
	themeOpt,
	toolTipPresets,
} from './utils/options';
// Shared inspector styles (.bPlPanelBody, .bPlTabPanel, .bPlLabel …). The barrel used to load this; it is
// now tree-shaken (webpack.config.js), so the stylesheet is imported directly.
import '../../../../bpl-tools/Components/style.scss';
import Background from '../../../../bpl-tools/Components/Background/Background';
import BButtonGroup from '../../../../bpl-tools/Components/BButtonGroup/BButtonGroup';
import BoxControl from '../../../../bpl-tools/Components/BoxControl/BoxControl';
import { ColorControl } from '../../../../bpl-tools/Components/ColorControl/ColorControl';
import ColorsControl from '../../../../bpl-tools/Components/ColorsControl/ColorsControl';
import Device from '../../../../bpl-tools/Components/Device/Device';
import Label from '../../../../bpl-tools/Components/Label/Label';
import Typography from '../../../../bpl-tools/Components/Typography/Typography';
import ShadowControl from '../../../../bpl-tools/Components/ShadowControl/ShadowControl';
import { pxUnit, vhUnit } from '../../../../bpl-tools/utils/options';
import { useEffect } from 'react';
import { cssSafe, safeColors, themeChanges } from './utils/functions';
import BorderControl from '../../../../bpl-tools/Components/Deprecated/BorderControl/BorderControl';
import ThemeSwitcher from './utils/panel/ThemeSwitcher';

const Settings = ( { attributes, setAttributes, device } ) => {
	const {
		language,
		code,
		theme,
		copyBtnOption,
		lineNumbers,
		height,
		width,
		codeTypo,
		clipBoard,
		wordWrap,
		padding,
		background,
		shadow = [],
		layout,
		headerTextColor,
		border,
		headerThemeOpt,
		headerPart,
		clipBoardColors,
		headingTitleTypo,
		copyIconSize = {},
		copyTypo = {},
		outputTypo = {},
		outputOption,
		outputColors,
	} = attributes;

	const [ DWidth, setDWidth ] = useState( 'tablet' );
	const [ DHeight, setDHeight ] = useState( 'desktop' );
	const [ typo, setTypo ] = useState( 'desktop' );

	// ✅ Default Code
	const defaultCode = `<!DOCTYPE html>
<html>
<body>
  <script>
    console.log("Hello World!");
  </script>
</body>
</html>`;

	useEffect( () => {
		if ( ! code || code.trim() === '' ) {
			setAttributes( { code: defaultCode } );
		}
	}, [ code, defaultCode, setAttributes ] );

	return (
		<>
			<InspectorControls>
				<TabPanel
					className="bPlTabPanel csbchTabPanel"
					activeClass="activeTab"
					tabs={ generalStyleTabs }
					onSelect={ tabController }
				>
					{ ( tab ) => (
						<>
							{ 'general' === tab.name && (
								<>
									<PanelBody
										className="bPlPanelBody"
										title={ __(
											'Code HighLight',
											'code-snippets-block'
										) }
										initialOpen={ true }
									>
										<Select
											value={ languageOpt.find(
												( option ) =>
													option.value === language
											) }
											options={ languageOpt }
											isSearchable
											onChange={ ( val ) =>
												setAttributes( {
													language: val?.value,
												} )
											}
										/>

										<TextareaControl
											className="csbch-mt10"
											label={ __(
												'Code',
												'code-snippets-block'
											) }
											value={ code }
											rows={ 12 }
											onChange={ ( val ) =>
												setAttributes( { code: val } )
											}
										/>

										<ToggleControl
											label={ __(
												'Line Number',
												'code-snippets-block'
											) }
											className="csbch-mt10"
											checked={ lineNumbers }
											onChange={ ( val ) =>
												setAttributes( {
													lineNumbers: val,
												} )
											}
										/>

										<ToggleControl
											label={ __(
												'Hide/Show Copy Button',
												'code-snippets-block'
											) }
											className="csbch-mt10"
											checked={ clipBoard }
											onChange={ ( val ) =>
												setAttributes( {
													clipBoard: val,
												} )
											}
										/>
										{ clipBoard === true && (
											<>
												<BButtonGroup
													label={ __(
														'Copy Button Type : ',
														'code-snippets-block'
													) }
													value={ copyBtnOption }
													className="csbch-mt10"
													onChange={ ( val ) =>
														setAttributes( {
															copyBtnOption: val,
														} )
													}
													options={ buttonList }
												/>
											</>
										) }

										<ToggleControl
											label={ __(
												'Word Wrap',
												'code-snippets-block'
											) }
											className="csbch-mt10"
											checked={ wordWrap }
											onChange={ ( val ) =>
												setAttributes( {
													wordWrap: val,
												} )
											}
										/>
									</PanelBody>

									<PanelBody
										className="bPlPanelBody"
										title={ __(
											'Theme',
											'code-snippets-block'
										) }
										initialOpen={ false }
									>
										<PanelRow>
											<Label className="csbch-mt0">
												{ __(
													'Select',
													'code-snippets-block'
												) }
											</Label>
											<SelectControl
												options={ themeOpt }
												className="csbch-mt10"
												value={ theme }
												onChange={ ( val ) => {
													const newAttrs =
														themeChanges(
															val,
															attributes
														);
													setAttributes( newAttrs );
												} }
											/>
										</PanelRow>
									</PanelBody>
									<PanelBody
										className="bPlPanelBody"
										title={ __(
											'Header',
											'code-snippets-block'
										) }
										initialOpen={ false }
									>
										<ToggleControl
											label={ __(
												'Header Option',
												'code-snippets-block'
											) }
											className="csbch-mt10"
											checked={ headerPart }
											onChange={ ( val ) =>
												setAttributes( {
													headerPart: val,
												} )
											}
										/>
										{ headerPart === true && (
											<>
												<PanelRow>
													<Label className="csbch-mt0">
														{ __(
															'Header Theme',
															'code-snippets-block'
														) }
													</Label>
													<SelectControl
														options={ headerThemes }
														className="csbch-mt10"
														value={ headerThemeOpt }
														onChange={ ( val ) =>
															setAttributes( {
																headerThemeOpt:
																	val,
															} )
														}
													/>
												</PanelRow>
											</>
										) }
									</PanelBody>
									<PanelBody
										className="bPlPanelBody"
										title={ __(
											'Output',
											'code-snippets-block'
										) }
										initialOpen={ false }
									>
										<ToggleControl
											label={ __(
												'Output Option',
												'code-snippets-block'
											) }
											className="csbch-mt10"
											checked={ outputOption }
											onChange={ ( val ) =>
												setAttributes( {
													outputOption: val,
												} )
											}
										/>
									</PanelBody>
								</>
							) }

							{ 'style' === tab.name && (
								<>
									<PanelBody
										className=" bPlPanelBody"
										title={ __(
											'Layout',
											'code-snippets-block'
										) }
										initialOpen={ false }
									>
										<BoxControl
											className=""
											label={ __(
												'Padding',
												'code-snippets-block'
											) }
											values={ padding }
											onChange={ ( val ) =>
												setAttributes( {
													padding: val,
												} )
											}
											resetValues={ {
												top: '0px',
												left: '0px',
												right: '0px',
												bottom: '0px',
											} }
										/>

										{ /* Width  */ }
										<PanelRow className="">
											<p></p>
											<Device
												device={ DWidth }
												onChange={ ( val ) =>
													setDWidth( val )
												}
											/>
										</PanelRow>
										<UnitControl
											className="csbch-mt0"
											label={ __(
												'Width',
												'code-snippets-block'
											) }
											labelPosition="left"
											value={ width[ DWidth ] }
											onChange={ ( val ) => {
												setAttributes( {
													width: {
														...width,
														[ DWidth ]: val,
													},
												} );
											} }
											units={ [
												pxUnit( 400 ),
												vhUnit( 30 ),
											] }
											isResetValueOnUnitChange={ true }
											beforeIcon="grid-view"
										/>

										{ /* height */ }
										<PanelRow className="">
											<p></p>
											<Device
												device={ DHeight }
												onChange={ ( val ) =>
													setDHeight( val )
												}
											/>
										</PanelRow>
										<UnitControl
											className=""
											label={ __(
												'Height',
												'code-snippets-block'
											) }
											labelPosition="left"
											value={ height[ DHeight ] }
											onChange={ ( val ) => {
												setAttributes( {
													height: {
														...height,
														[ DHeight ]: val,
													},
												} );
											} }
											units={ [
												pxUnit( 400 ),
												vhUnit( 30 ),
											] }
											isResetValueOnUnitChange={ true }
											beforeIcon="grid-view"
										/>
										<PanelRow>
											<Label className="csbch-mt0">
												{ __(
													'Align',
													'code-snippets-block'
												) }
											</Label>
											<SelectControl
												className="csbch-mt10"
												options={ align }
												value={ layout?.align }
												onChange={ ( val ) =>
													setAttributes( {
														layout: {
															...layout,
															align: val,
														},
													} )
												}
											/>
										</PanelRow>

										<BorderControl
											className=""
											label={ __(
												'Border',
												'code-snippets-block'
											) }
											value={ border }
											onChange={ ( val ) =>
												setAttributes( { border: val } )
											}
										/>
										<ShadowControl
											label={ __(
												'Shadow:',
												'code-snippets-block'
											) }
											value={ shadow }
											onChange={ ( v ) => {
												setAttributes( {
													shadow: updateData(
														shadow,
														v
													),
												} );
											} }
										/>
									</PanelBody>

									<PanelBody
										className="bPlPanelBody"
										title={ __(
											'Container',
											'code-snippets-block'
										) }
										initialOpen={ false }
									>
										<Background
											className=""
											label={ __(
												'Background',
												'code-snippets-block'
											) }
											value={ background }
											onChange={ ( val ) =>
												setAttributes( {
													background: val,
												} )
											}
										/>
									</PanelBody>

									<PanelBody
										className="bPlPanelBody"
										title={ __(
											'Header',
											'code-snippets-block'
										) }
										initialOpen={ false }
									>
										<Typography
											label={ __(
												'Typography',
												'code-snippets-block'
											) }
											value={ headingTitleTypo }
											onChange={ ( v ) =>
												setAttributes( {
													headingTitleTypo: v,
												} )
											}
										/>
										<ColorControl
											label={ __(
												'Text Color',
												'code-snippets-block'
											) }
											value={ cssSafe(
												headerTextColor?.color
											) }
											onChange={ ( val ) =>
												setAttributes( {
													headerTextColor: {
														...headerTextColor,
														color: val,
													},
												} )
											}
										/>
									</PanelBody>

									<PanelBody
										className=" bPlPanelBody"
										title={ __(
											'Code Appearance',
											'code-snippets-block'
										) }
										initialOpen={ false }
									>
										<PanelRow className="">
											<p></p>
											<Device
												device={ typo }
												onChange={ ( val ) =>
													setTypo( val )
												}
											/>
										</PanelRow>

										<RangeControl
											className=""
											label={ __(
												'Font-size',
												'code-snippets-block'
											) }
											labelPosition="left"
											value={ codeTypo[ typo ] }
											onChange={ ( val ) => {
												setAttributes( {
													codeTypo: {
														...codeTypo,
														[ typo ]: val,
													},
												} );
											} }
										/>
									</PanelBody>

									<PanelBody
										className=""
										title={ __(
											'Copy Clipboard',
											'code-snippets-block'
										) }
										initialOpen={ false }
									>
										{ copyBtnOption === 'Text' && (
											<>
												<Typography
													label={ __(
														'Typography',
														'code-snippets-block'
													) }
													value={ copyTypo }
													onChange={ ( v ) =>
														setAttributes( {
															copyTypo: v,
														} )
													}
												/>
											</>
										) }

										<ColorsControl
											value={ safeColors(
												clipBoardColors
											) }
											onChange={ ( val ) =>
												setAttributes( {
													clipBoardColors: val,
												} )
											}
										/>

										{ copyBtnOption !== 'Text' && (
											<>
												<PanelRow>
													<Label className="">
														{ __(
															'Icon Size',
															'code-snippets-block'
														) }
													</Label>{ ' ' }
													<Device />{ ' ' }
												</PanelRow>
												<RangeControl
													className=""
													value={
														copyIconSize?.[ device ]
													}
													onChange={ ( v ) =>
														setAttributes( {
															copyIconSize:
																updateData(
																	copyIconSize,
																	v,
																	device
																),
														} )
													}
												/>
											</>
										) }
									</PanelBody>
									{ outputOption && (
										<PanelBody
											className=""
											title={ __(
												'Output Appearance',
												'code-snippets-block'
											) }
											initialOpen={ false }
										>
											<Typography
												label={ __(
													'Typography',
													'code-snippets-block'
												) }
												value={ outputTypo }
												onChange={ ( v ) =>
													setAttributes( {
														outputTypo: v,
													} )
												}
											/>

											<ColorsControl
												value={ safeColors(
													outputColors
												) }
												onChange={ ( val ) =>
													setAttributes( {
														outputColors: val,
													} )
												}
											/>
										</PanelBody>
									) }
								</>
							) }
						</>
					) }
				</TabPanel>
			</InspectorControls>

			<BlockControls>
				<ThemeSwitcher
					themes={ toolTipPresets }
					value={ theme }
					isTooltip={ false }
					onChange={ ( val ) =>
						setAttributes( themeChanges( val, attributes ) )
					}
				/>
			</BlockControls>
		</>
	);
};

export default Settings;
