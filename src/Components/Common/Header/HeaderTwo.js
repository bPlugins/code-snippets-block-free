const HeaderTwo = ( { attributes } ) => {
	const { language } = attributes;

	return (
		<div className="headerOne">
			<span className="code-header headerTwo">
				<span className="bchHeaderText">{ language }</span>
			</span>
		</div>
	);
};

export default HeaderTwo;
