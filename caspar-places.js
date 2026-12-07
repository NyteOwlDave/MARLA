
;
; PEACH_KEY = "caspar-places.js"
; PUBLISHED = "2026-DEC-06 ~ 07:55"
; CASPAR    = "omega ~ firefox ~ omega"
;
; message = say
;

function publish() {
	cls();
 	k = ( PEACH_KEY ); v = sce . value;
 	localStorage   . setItem( k, v );
 	sessionStorage . setItem( k, v );
 	console . debug( `Wrote ${k} to Both Stores` );
}

function caspar() {
	say( CASPAR );
}

caspar . address = "http://dave-tower/app/casper/";

caspar . visit = function() {
	return visit( caspar . address );
};

caspar . lives = function() {
	return visit( "http://tiny.cc/caspar-lives" );
}

function session_keys() {
	alert( mem( sessionStorage ).join( "\n" ) );
}


;
; publish()
; say( "Processing ..." )
;
; ( 0 ) && say( "OK!" )
; ( 0 ) && say( "Cool!!!" )
;
; ( 1 ) && caspar()
; ( 0 ) && caspar.visit()
; ( 0 ) && caspar.lives()
;


