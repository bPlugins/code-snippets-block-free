import produce from 'immer';

export const themeChanges = ( theme, attributes ) => {
	return produce( attributes, ( draft ) => {
		draft.theme = theme;
		switch ( theme ) {
			case 'white':
				draft.lineNumbers = false;
				draft.headerBg = {
					color: '#E5EDFF',
				};
				draft.headerThemeOpt = 'three';
				draft.headerTextColor = {
					color: '#000000',
				};
				draft.border = {
					color: '#A3C9FF',
					style: 'solid',
					width: '1px',
					radius: '7px',
				};
				draft.codeBg = {
					color: '#F8F9FF',
				};
				draft.outputOption = true;
				break;
			case 'porple':
				draft.lineNumbers = true;
				draft.headerBg = {
					color: '#2f446e',
				};
				draft.headerThemeOpt = 'one';
				draft.headerTextColor = {
					color: '#ffff',
				};
				draft.border = {
					color: '#000',
					style: 'solid',
					width: '0px',
				};
				draft.codeBg = {
					color: '#292c36',
				};
				draft.outputOption = false;
				break;
			case 'twilight':
				draft.lineNumbers = true;
				draft.headerBg = {
					color: '#2f446e',
				};
				draft.headerTextColor = {
					color: '#ffff',
				};
				draft.headerThemeOpt = 'one';
				draft.border = {
					color: '#000',
					style: 'solid',
					width: '0px',
				};
				draft.codeBg = {
					color: '#1e1e1e',
				};
				draft.outputOption = false;
				break;
			case 'solarizedLight':
				draft.lineNumbers = true;
				draft.headerBg = {
					color: '#2f446e',
				};
				draft.headerThemeOpt = 'one';
				draft.headerTextColor = {
					color: '#ffff',
				};
				draft.border = {
					color: '#000',
					style: 'solid',
					width: '0px',
				};
				draft.codeBg = {
					color: '#fdf6e3',
				};
				draft.outputOption = false;
				break;
			case 'github':
				draft.lineNumbers = true;
				draft.headerBg = {
					color: '#2f446e',
				};
				draft.headerThemeOpt = 'one';
				draft.headerTextColor = {
					color: '#ffff',
				};
				draft.border = {
					color: '#000',
					style: 'solid',
					width: '0px',
				};
				draft.codeBg = {
					color: '#F3F3F3',
				};
				draft.outputOption = true;
				break;
			case 'vs-dark':
				draft.lineNumbers = true;
				draft.headerBg = {
					color: '#2f446e',
				};
				draft.headerThemeOpt = 'four';
				draft.headerTextColor = {
					color: '#ffff',
				};
				draft.border = {
					color: '#000',
					style: 'solid',
					width: '0px',
				};
				draft.codeBg = {
					color: '#202020',
				};
				draft.outputOption = true;
				break;
			case 'gradient-light':
				draft.lineNumbers = true;
				draft.headerBg = {
					color: '#2f446e',
				};
				draft.headerThemeOpt = 'three';
				draft.headerTextColor = {
					color: '#ffff',
				};
				draft.border = {
					color: '#000',
					style: 'solid',
					width: '0px',
				};
				draft.codeBg = {
					color: 'linear-gradient(295deg, #f9ccff 0%, #e6bbf9 11%, #9ec6f9 32%, #55e6ee 60%, #91f5d1 74%, #f9ffbf 98%)',
				};
				draft.outputOption = true;
				break;
			case 'tomorrow':
				draft.lineNumbers = true;
				draft.headerBg = {
					color: '#2f446e',
				};
				draft.headerThemeOpt = 'one';
				draft.headerTextColor = {
					color: '#ffff',
				};
				draft.border = {
					color: '#000',
					style: 'solid',
					width: '0px',
				};
				draft.codeBg = {
					color: '#fff',
				};
				draft.outputOption = false;
				break;
			case 'codepen-embed':
				draft.lineNumbers = true;
				draft.headerBg = {
					color: '#2f446e',
				};
				draft.headerThemeOpt = 'four';
				draft.headerTextColor = {
					color: '#ffff',
				};
				draft.border = {
					color: '#000',
					style: 'solid',
					width: '0px',
				};
				draft.codeBg = {
					color: '#222',
				};
				draft.outputOption = true;
				break;
			case 'far':
				draft.lineNumbers = true;
				draft.headerBg = {
					color: '#2f446e',
				};
				draft.headerThemeOpt = 'three';
				draft.headerTextColor = {
					color: '#ffff',
				};
				draft.border = {
					color: '#000',
					style: 'solid',
					width: '0px',
				};
				draft.codeBg = {
					color: '#000080',
				};
				draft.outputOption = true;
				break;
			case 'dark':
				draft.lineNumbers = true;
				draft.headerBg = {
					color: '#2f446e',
				};
				draft.headerThemeOpt = 'one';
				draft.headerTextColor = {
					color: '#ffff',
				};
				draft.border = {
					color: '#000',
					style: 'solid',
					width: '0px',
				};
				draft.codeBg = {
					color: '#303030',
				};
				draft.outputOption = false;
				break;
			default:
				draft.lineNumbers = true;
				draft.headerBg = {
					color: '#2f446e',
				};
				draft.headerThemeOpt = 'one';
				draft.border = {
					color: '#000',
					style: 'solid',
					width: '0px',
				};
				draft.headerTextColor = {
					color: '#ffff',
				};
				draft.outputOption = false;
				draft.codeBg = {
					color: '#F3F3F3',
				};
		}
	} );
};
