
;
; PEACH_KEY = "marla-download.js"
; PUBLISHED = "2026-DEC-06 ~ 07:28"
; CASPAR    = "omega ~ firefox ~ tower"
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

function marla_folder() {
	const s = location . href;
	const p = s . split( "/" );
	p . pop();
	return p . join( "/" );
}

function post_folder() {
	const s = marla_folder();
	const t = "posts";
	return ( [ s, t ].join( "/" ) );
}

function download_memo( url, options ) {
	function accept( s ) {
		sce . received = ( s );
		sce . memo = ( s );
		hud . memo . show();
		const u = ( sce . recent );
		say ( "Received Memo : " + u );
		console . debug( "SEE : sce . received" );
		console . debug( "SEE : sce . recent"   );
	}
	function reject( e ) {
		console . error ( e );
		console . debug( "SEE : sce . recent"   );
		window  . alert ( e );
		say ( "Download Failed" );
	}
	sce . recent = ( url );
	say ( "Download := " + url );
	const req = fetch( url, options );
	return  ( req )
	. then  ( rsp => rsp.text() )
	. then  ( accept )
	. catch ( reject )
	;
};

function list_posts( options ) {
	const p = marla_folder();
	const s = "posts";
	const k = "posts.list";
	const url = [ p, s, k ].join( "/" );
	return download_memo( url, options );
};

function list_jsom( options ) {
	const p = marla_folder();
	const s = "posts";
	const k = "posts.jsom";
	const url = [ p, s, k ].join( "/" );
	return download_memo( url, options );
};

function show_post_folder( silent ) {
	const u = post_folder();
	say( u );
	console . log  ( u );
	if ( silent ) { return; }
	window  . alert( u );
}

;
; publish()
; say( "Processing ..." )
;
; ( 0 ) && say( "OK!" )
; ( 0 ) && say( "Cool!!!" )
;
; ( 0 ) && session_keys()
;
; ( 0 ) && list_posts()
; ( 0 ) && list_jsom()
; ( 0 ) && show_post_folder()
;
; ( 1 ) && caspar()
; ( 0 ) && caspar.visit()
; ( 0 ) && caspar.lives()
;


