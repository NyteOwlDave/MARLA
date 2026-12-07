<style>
.action {
    display : inline-block;
    user-select : none;
    cursor : pointer;
}
.action:hover {
    transform : scale( 1.7 );
    text-shadow : 0 0 5px gold;
}
</style>

<!-- ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ -->

### Marla's Memo Database

----------------------------------------------------------------

# Database Management

----------------------------------------------------------------

<fieldset id="post_manager">
<legend> <h2> Post Manager </h2> </legend>
<section center>
  <h3> Filenames </h3>
  <select id="post_names"></select>
  <span class="post action" onclick="dome(event)" title="Add Post">➕</span>
  <span class="post action" onclick="dome(event)" title="Remove Post">➖</span>
  <span class="post action" onclick="dome(event)" title="Refresh">♻️</span>
  <span class="post action" onclick="dome(event)" title="Save">💾</span>
</section>
<section center>
  <h3> JSOM Editor </h3>
  <textarea id="jsom" class="siox"></textarea>
<hr>
  <div center>
    <span class="jsom action" onclick="dome(event)" title="Refresh">♻️</span>
    <span class="jsom action" onclick="dome(event)" title="Rename">🏷️</span>
    <span class="jsom action" onclick="dome(event)" title="Save">💾</span>
    <span class="jsom action" onclick="dome(event)" title="Open">📂</span>
    <span class="jsom action" onclick="dome(event)" title="Zoom">💠</span>
    <span class="jsom action" onclick="dome(event)" title="New">🗑️</span>
    <span class="jsom action" onclick="dome(event)" title="Concept">💡</span>
    <span class="jsom action" onclick="dome(event)" title="Toolkit">🛠️</span>
  </div>
</section>
</fieldset>

----------------------------------------------------------------

<script>
function request( url, options, accept, reject ) {
    if ( "function" !== typeof window.fetch ) {
        const e = new Error( "Agent doesn't support fetch()" );
        reject( e );
    }
    request . recent = ( url );
    console . info( "Requested Address : ", url );
    const req = fetch( url, options );
    return (( req )
    . then  ( rsp => rsp.text() )
    . then  ( accept )
    . catch ( reject ));
}
</script>

<script>
request . filenames = function( options ) {
    const k = "posts.jsom";
    const reject =( e )=> {
        const u = ( request . recent );
        console . warn ( "Request Failed : ", u );
        console . warn ( e );
        window  . alert( e );
    }
    const accept =( s )=> {
        const u = ( request . recent );
        console . info( "Request Succeeded : ", u );
        write_filenames( s );
    }
    const url = marla_address( k , "posts" );
    return request( url, options, accept, reject );
}
</script>

<script>
request . jsom = function( options ) {
    const k = "posts.jsom";
    const reject =( e )=> {
        const u = ( request . recent );
        console . warn( "Request Failed : ", u );
        console . warn ( e );
        write_jsom( e );
    }
    const accept =( s )=> {
        const u = ( request . recent );
        console . info( "Request Succeeded : ", u );
        write_jsom( s );
    }
    const url = marla_address( k , "posts" );
    return request( url, options, accept, reject );
}
</script>

<!-- ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ -->

<script>
function marla_address( k, s, p ) {
    p = ( str( p ) || marla_provider() );
    s = str( s );
    k = str( k );
    if ( s ) {
        return [ p, s, k ].join( "/" );
    } else {
        return [ p, k ].join( "/" );
    }
}
</script>

<!-- ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ -->

<script>
function marla_provider() {
    let u = ( location . href );
    if ( u . endsWith( ".html" ) ) {
        const p = ( u . split( "/" ) );
        p . pop();
        return ( p . join( "/" ) );
    } else {
        return ( u );
    }
}
</script>

<!-- ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ -->

<script>
function bummer( e ) {
    console . error ( e );
    window  . alert ( e );
}
</script>

<!-- ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ -->

<script>
function dome( event ) {
    try {
        const sender = event.target;
        const cnames = sender.classList;
        if( cnames . contains( "jsom" ) ) {
            return dispatch . jsom( event );
        }
        if( cnames . contains( "post" ) ) {
            return dispatch . post( event );
        }
        throw new Error( "Invalid Sender Class" );
    } catch (e) { bummer(e); }
}
</script>

<!-- ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ -->

<script>
function todo( s ) {
    const t = "〖 TODO 〗\n";
    const m = [ t, s ];
    window . alert( qlc( m ) );
}
</script>

<!-- ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ -->

<script>

function do_add_post( event ) {
    todo( "➕ Add Post" );
}

function do_remove_post( event ) {
    todo( "➖ Remove Post" );
}

function do_refresh_posts( event ) {
    todo( "♻️ Refresh Post Filenames" );
}

function do_save_posts( event ) {
    todo( "💾 Save Post Filenames" );
}

</script>

<!-- ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ -->

<script>

function do_jsom_refresh( event ) {
    // todo( "♻️ Refresh JSOM" );
    request . jsom();
}

function do_jsom_rename( event ) {
    // todo( "🏷️ Rename JSOM" );
    let t = jsom . title;
    t = ( str( t ) || "posts.jsom" );
    jsom . title = ( t );
    const msg = "🏷️ Rename JSOM";
    t = str( window.prompt( msg, t ) );
    if ( t ) {
        jsom . title = ( t );
        alert( t );
    } else {
        alert( jsom . title );
    }
}

function do_jsom_save( event ) {
    todo( "💾 Save JSOM" );
}

function do_jsom_open( event ) {
    todo( "📂 Open JSOM" );
}

function do_jsom_zoom( event ) {
//  todo( "💠 Zoom Editor" );
    jsom . requestFullscreen();
    jsom . focus();
}

function do_jsom_new( event ) {
//  todo( "🗑️ Clear Editor" );
    const msg = "🗑️ Clear Editor ?";
    if (! confirm( msg ) ) {
        return;
    }
    jsom . value = "";
}

function do_edit_concept( event ) {
    // todo( "💡 Edit Concept Document" );
    travel( places[ "Marla Concept" ] );
}

function do_show_toolkit( event ) {
    // todo( "🛠️ Show Toolkit" );
    travel( places[ "Marla Toolkit" ] );
}

</script>

<!-- ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ -->

<script>

function dispatch( action ) {
    function oops() {
        console . warn( "Invalid Action : ", action );
        throw new Error( "Expected : Function or Script" );
    }
    try {
        if ( "function" === typeof action ) {
            action();
        } else if ( "string" === typeof action ) {
            window . eval( action );
        } else {
            oops();
        }
    } catch ( e ) {
        alert( typeof action );
        bummer( e );
    }
}

</script>

<!-- ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ -->

<script>
dispatch . token = function( event ) {
    let o = ( event );
    if ( o instanceof Event ) {
        o = ( event . target );
    }
    if ( o instanceof HTMLElement ) {
        o = o . textContent;
    }
    if ( "string" === typeof o ) {
        return ( o . trim() );
    }
    console . warn(
        "Invalid Token Source : ", event
    );
    throw new Error(
        "Expected : Event, HTML Element, or String"
    );
};
</script>

<!-- ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ -->

<script>

dispatch . jsom = function( event ) {
    event . preventDefault();
    const token = dispatch . token( event );
    const actions = ( dispatch . actions . jsom );
    const action = actions[ token ];
    dispatch( action );
};

</script>

<!-- ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ -->

<script>

dispatch . post = function( event ) {
    event . preventDefault();
    const token = dispatch . token( event );
    const actions = ( dispatch . actions . post );
    const action = actions[ token ];
    dispatch( action );
};

</script>

<!-- ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ -->

<script>

dispatch . decals = [
  "➕"  , "➖" , "♻️"
, "💾" , "📂"
, "💡" , "🛠️"
, "◩"  , "🔳" , "💠"
, "☰"  , "፠"
];

</script>

<!-- ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ -->

<script>

dispatch . hints = {
  "➕"   : "Add"
, "➖"   : "Remove"
, "♻️"  : "Refresh"
, "💡"  : "Concept"
, "🛠️" : "Toolkit"
, "◩"   : "Toggle"
, "🔳"  : "HUD"
, "💠"  : "Zoom"
, "☰"   : "Menu Open"
, "፠"   : "Menu Close"
, "📂"  : "File Open"
, "💾"  : "File Save"
, "🗑️" : "File New"
, "🏷️" : "File Rename"
};

</script>

<!-- ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ -->

<script>

dispatch . actions = function() {
    return [ "jsom", "post" ];
};

</script>

<!-- ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ -->

<script>

dispatch . actions . jsom = {
  "♻️"   : do_jsom_refresh
, "🏷️"  : do_jsom_rename
, "💾"   : do_jsom_save
, "📂"   : do_jsom_open
, "💠"   : do_jsom_zoom
, "🗑️"  : do_jsom_new
, "💡"   : do_edit_concept
, "🛠️"  : do_show_toolkit
};

</script>

<!-- ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ -->

<script>

dispatch . actions . post = {
  "➕"   : do_add_post
, "➖"   : do_remove_post
, "♻️"  : do_refresh_posts
, "💾"  : do_save_posts
};

</script>

<!-- ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ -->

<script>
function write_jsom( s ) {
    jsom . value = ( s );
}
</script>

<script>
function write_filenames( s ) {
    const m = qlp( s );
    droplist . populate( s, "filenames" );
}
</script>


<!-- ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ -->

<script>
function droplist() {
    const ops = ( droplist );
    const t = ops . title = "Drop List";
    alert( "〖 ${t} is Incomplete 〗" );
}
</script>


<!-- ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ -->

<script>
droplist . populate = function( items, owner ) {
    const add =( s )=> {
        s = str( s );
        if (! s ) { return; }
        const ce = elx( "OPTION" );
        ce . value = ce . textContent = ( s );
        return ( owner . appendChild( ce ) );
    };
};
</script>

<!-- ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ -->

<script>
;
; doc = ( document )
; nop =( o )=> ( o )
; str =( o )=> String( o || "" ).trim()
; elx =( t )=> ( doc . createElement ( t ) )
; gid =( i )=> ( doc . getElementById( i ) )
; qlc =( o, sep="\n" )=> ( o . join( sep ) )
; qlp =( o, sep="\n" )=> (
  ( o ).split( sep ).map( str ).filter( nop )
)
;
</script>

<!-- ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ -->

<script>
function travel( url ) {
    const doc = ( document );
    const a = ( doc . createElement( "A" ) );
    a . target = ( url );
    a . href   = ( url );
    a . click();
}
</script>

<!-- ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ -->

<script>
places = {
  "Marla Omega"
: "http://dave-tower/app/marla/"
, "Marla Tower"
: "http://dave-tower/app/marla/"
, "Marla Toolkit"
: "./marla-toolkit.html"
, "Marla Concept"
: "http://tiny.cc/marla-concept"
};
</script>

<!-- ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ -->

<script>
jsom . title = "posts.jsom";
</script>

<!-- ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ -->
