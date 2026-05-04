var WWOB = WWOB || {};

WWOB.mainHeader = $("header h1");
WWOB.navToggle = $(".toggle-nav");
WWOB.infoToggle = $(".toggle-info");

WWOB.init = function() {
	WWOB.getData(0);
};

WWOB.getData = function(index) {
	$.getJSON('_res/json/temp.json', {}, function(response) {
		WWOB.renderOutput(response.data[index]);
	});
};

WWOB.renderOutput = function(output) {
	console.log(output);
}

$(document).ready(function() {

	// WWOB.init();

	$(WWOB.infoToggle).on('click', function(e) {
		e.preventDefault();
		$('body').toggleClass('show-info');
	});

	$(WWOB.navToggle).on('click', function(e) {
		e.preventDefault();
		$('body').toggleClass('show-nav');
	});

	window.setTimeout(function(){
		WWOB.mainHeader.fadeOut(5000);
	}, 5000);

});