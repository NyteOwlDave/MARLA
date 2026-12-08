; ( console.clear() )
;
; PEACH_KEY = "marla-jsomizer-v1p0.js"
; UPDATED   = "2026-DEC-08 ~ 02:02"
; CASPAR    = "Tower ~ Firefox ~ Tower"
;
; k = ( PEACH_KEY ); v = ( jsom.value );
; localStorage . setItem( k, v )
; sessionStorage . setItem( k, v )
; console . info( "Persisted to Both Stores" )
;

RS="\n";
FS=":";
FF="---";
txt = ( o )=> String( o || "" );
qlc = ( o ,sep=RS )=>( o.join( RS ) );
qlp = ( s ,sep=RS )=>(
   s.split( RS ).map( str ).filter( nop )
);
qlx = ( s ,sep=RS )=>(
   s.split( RS ).map( txt ).filter( nop )
);
function dict( s ) {
   const book = {};
   const page = [];
   const lines = str( s );
   
}
function jsomize( s ) {
   const pages = [];
   let page  = [];
   const println =( s )=> {
      page.push( s );
      jot( s );
   };
   const eject =()=> {
       if ( page.length ) {
          const doc = qlc( page );
          pages . push( doc );
          page  = [];
          jot( doc );
       } else {
          jot( "No Page to Eject" );
       }
   };
   const read =( s )=> {
      const t = str( s );
      if ( t.startsWith( FF ) ) {
         eject();
      } else {
         println( s );
      }
   };
   const lines = qlx( s );
   lines . forEach( read );
   return ( pages );   
}

sample1 = ( `
-------------------------------------
Who   : Marla
When  : Now
Where : Tower
What  : JSOMizer 1.0
Why   : Needed for Post MGR Tool
How   : Post MGR Tool's Editor
-------------------------------------
This example is parsed into pages.
The result is composed as JSOM.
-------------------------------------
` );

function job( s ) {
   j = jst( jsomize( s ) );
   jsom . output = ( j );
};

function recap() {
  st = "font-size:18pt; color:gold";
  c = console;
  c.log( "%cSee : jsom.output", st );
};

; ( 0 ) && job( sample1 );
; ( 0 ) && recap();


