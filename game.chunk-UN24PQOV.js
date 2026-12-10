import{B as Lo,c as Vt,d as Mo,k as mt,l as Vu,y as Li}from"./game.chunk-OMVT7ZAL.js";import{I as Js,b as Wu,c as Xu,y as _r,z as $u}from"./game.chunk-R5Q6ZPRQ.js";import{A as gr,C as js,H as Gu,ca as Qs,da as ku,ga as zu,va as Ku,y as Hu,z as Bu}from"./game.chunk-UWSZYYHH.js";import{a as Gr,b as xf,c as Sf,d as Ef,f as Oa,g as Mf}from"./game.chunk-FHQIAOKZ.js";import{$ as Fr,D as xo,Ec as ci,Ee as _f,Fe as vf,Y as rf,Z as Ia,_ as Un,aa as of,ba as af,ca as Or,da as Hr,ea as So,ed as ff,fa as ot,ga as dt,ia as sf,ja as Ua,la as lf,le as fr,ma as li,me as Eo,na as cf,ne as Br,oe as Nn,pe as ur,qe as uf,re as fi,se as df,te as Na,ue as hf,ve as pf,we as mf,xe as Fa,ye as ui,ze as gf}from"./game.chunk-5MJU7KUN.js";import{j as Ot,l as vo}from"./game.chunk-V34HN7E4.js";import{$ as Va,$a as xi,$b as uu,A as Df,Ab as As,Ac as pu,B as If,Ba as jt,Bb as Rs,Bc as bi,Bd as Jt,C as Uf,Ca as iu,Cb as ys,Cc as mu,Cg as Fu,D as Nf,Da as au,Db as Cs,Dc as gu,Dd as Ru,De as Vs,Df as Rn,Dg as Ou,E as Ff,Ea as Ro,Eb as Ps,Ec as Ti,Ee as yo,Ef as Pi,F as Of,Fa as Za,Fb as Mi,Fc as _u,Fd as Bs,Ff as Nu,G as Hf,Ga as Yn,Gb as Ls,Gd as wi,Ge as Co,H as Bf,Ha as Fn,Hc as Ns,Hd as ye,He as Du,I as Gf,Ia as An,Ie as Ws,J as kf,Ja as ja,Jd as Gs,Je as Ri,K as zf,Ka as Qa,L as Vf,La as Xr,M as Wf,Ma as su,N as Xf,Na as lu,O as $f,Oa as cu,Od as Ue,P as Kf,Pa as fu,Q as Yf,Qa as rn,Qc as Fs,R as qf,Ra as hr,Rc as Os,S as za,Sa as pr,T as Zf,Ta as gi,Td as yu,U as jf,Ua as Ja,V as Qf,Va as mr,Vd as Cu,W as Jf,Wa as es,X as eu,Xd as en,Y as tu,Ya as ts,Z as nu,Za as _i,Zc as vu,Zd as Mt,_ as pn,_a as vi,_b as Ds,_c as xu,a as bf,aa as Wa,ab as Si,ac as gn,ae as Pu,ba as Xa,bb as ns,bc as $r,bd as Hs,ca as $a,cb as rs,cc as Is,cd as Qe,d as Tf,da as Ka,db as os,dc as Us,dd as ct,e as Ha,ea as Ya,eb as is,ec as it,ed as Su,f as wf,fa as qa,fb as as,ff as yi,fg as Ks,gb as ss,gd as Eu,ge as Lu,gf as Xs,hb as ls,hd as Mu,he as Pt,i as bo,ib as cs,id as bu,if as Lt,j as Af,ja as Wr,jb as fs,jd as Tu,k as kr,ka as dr,kb as Ei,ke as qn,kg as Po,l as zr,la as di,lb as us,ld as et,m as Wt,ma as hi,mb as ds,md as Qt,me as Yr,n as qt,na as wo,nb as hs,nd as J,ne as ks,ng as Ys,nh as Zs,o as wn,oa as mn,ob as ps,od as Ve,oe as zs,p as To,pa as pi,pb as ms,pd as pt,q as Ba,qa as ru,qb as gs,qe as Ai,r as Ga,ra as Kn,rb as _s,s as ka,sa as ou,sb as vs,sf as Ci,t as Rf,tb as xs,td as wu,tf as Gt,ua as Ao,ub as Ss,ud as Dt,uf as $s,v as Vr,vb as Es,vf as Iu,vg as qs,w as yf,wa as Et,wb as Ms,wd as on,wf as an,x as Cf,xa as mi,xb as bs,xd as Kr,xf as Uu,y as Pf,yb as Ts,yc as du,z as Lf,za as Zt,zb as ws,zc as hu,zd as Au}from"./game.chunk-X5TZQDMQ.js";function gd(){let e=null,n=!1,t=null,r=null;function o(i,a){r=e.requestAnimationFrame(o),t(i,a)}return{start:function(){n!==!0&&t!==null&&e!==null&&(r=e.requestAnimationFrame(o),n=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),n=!1},setAnimationLoop:function(i){t=i},setContext:function(i){e=i}}}function c0(e){let n=new WeakMap;function t(s,l){let c=s.array,f=s.usage,u=c.byteLength,d=e.createBuffer();e.bindBuffer(l,d),e.bufferData(l,c,f),s.onUploadCallback();let h;if(c instanceof Float32Array)h=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=e.HALF_FLOAT;else if(c instanceof Uint16Array)s.isFloat16BufferAttribute?h=e.HALF_FLOAT:h=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=e.SHORT;else if(c instanceof Uint32Array)h=e.UNSIGNED_INT;else if(c instanceof Int32Array)h=e.INT;else if(c instanceof Int8Array)h=e.BYTE;else if(c instanceof Uint8Array)h=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:s.version,size:u}}function r(s,l,c){let f=l.array,u=l.updateRanges;if(e.bindBuffer(c,s),u.length===0)e.bufferSubData(c,0,f);else{u.sort((h,g)=>h.start-g.start);let d=0;for(let h=1;h<u.length;h++){let g=u[d],S=u[h];S.start<=g.start+g.count+1?g.count=Math.max(g.count,S.start+S.count-g.start):(++d,u[d]=S)}u.length=d+1;for(let h=0,g=u.length;h<g;h++){let S=u[h];e.bufferSubData(c,S.start*f.BYTES_PER_ELEMENT,f,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function o(s){return s.isInterleavedBufferAttribute&&(s=s.data),n.get(s)}function i(s){s.isInterleavedBufferAttribute&&(s=s.data);let l=n.get(s);l&&(e.deleteBuffer(l.buffer),n.delete(s))}function a(s,l){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){let f=n.get(s);(!f||f.version<s.version)&&n.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}let c=n.get(s);if(c===void 0)n.set(s,t(s,l));else if(c.version<s.version){if(c.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(c.buffer,s,l),c.version=s.version}}return{get:o,remove:i,update:a}}var f0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,u0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,d0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,h0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,p0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,m0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,g0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,_0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,v0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,x0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,S0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,E0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,M0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,b0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,T0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,y0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,C0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,P0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,L0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,D0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,I0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,U0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,N0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,F0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,O0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,H0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,B0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,G0="gl_FragColor = linearToOutputTexel( gl_FragColor );",k0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,z0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,V0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,W0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,X0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,K0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Y0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,q0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Z0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,j0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Q0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,J0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,eg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,ng=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,rg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,og=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ig=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ag=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,cg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,fg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ug=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dg=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,hg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_g=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Sg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Eg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ag=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Rg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Cg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ig=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Ug=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ng=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Og=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Gg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$g=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Kg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Yg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,qg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Zg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Qg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,e_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,t_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,n_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,r_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,o_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,i_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,a_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,s_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,l_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,c_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,f_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,u_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,__=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,v_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,x_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,S_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,E_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,b_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,T_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,w_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,A_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,R_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,y_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,C_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,P_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,L_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,D_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,I_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,U_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,N_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,F_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,O_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,H_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,B_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,G_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,k_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,z_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,V_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Le={alphahash_fragment:f0,alphahash_pars_fragment:u0,alphamap_fragment:d0,alphamap_pars_fragment:h0,alphatest_fragment:p0,alphatest_pars_fragment:m0,aomap_fragment:g0,aomap_pars_fragment:_0,batching_pars_vertex:v0,batching_vertex:x0,begin_vertex:S0,beginnormal_vertex:E0,bsdfs:M0,iridescence_fragment:b0,bumpmap_pars_fragment:T0,clipping_planes_fragment:w0,clipping_planes_pars_fragment:A0,clipping_planes_pars_vertex:R0,clipping_planes_vertex:y0,color_fragment:C0,color_pars_fragment:P0,color_pars_vertex:L0,color_vertex:D0,common:I0,cube_uv_reflection_fragment:U0,defaultnormal_vertex:N0,displacementmap_pars_vertex:F0,displacementmap_vertex:O0,emissivemap_fragment:H0,emissivemap_pars_fragment:B0,colorspace_fragment:G0,colorspace_pars_fragment:k0,envmap_fragment:z0,envmap_common_pars_fragment:V0,envmap_pars_fragment:W0,envmap_pars_vertex:X0,envmap_physical_pars_fragment:ng,envmap_vertex:$0,fog_vertex:K0,fog_pars_vertex:Y0,fog_fragment:q0,fog_pars_fragment:Z0,gradientmap_pars_fragment:j0,lightmap_pars_fragment:Q0,lights_lambert_fragment:J0,lights_lambert_pars_fragment:eg,lights_pars_begin:tg,lights_toon_fragment:rg,lights_toon_pars_fragment:og,lights_phong_fragment:ig,lights_phong_pars_fragment:ag,lights_physical_fragment:sg,lights_physical_pars_fragment:lg,lights_fragment_begin:cg,lights_fragment_maps:fg,lights_fragment_end:ug,lightprobes_pars_fragment:dg,logdepthbuf_fragment:hg,logdepthbuf_pars_fragment:pg,logdepthbuf_pars_vertex:mg,logdepthbuf_vertex:gg,map_fragment:_g,map_pars_fragment:vg,map_particle_fragment:xg,map_particle_pars_fragment:Sg,metalnessmap_fragment:Eg,metalnessmap_pars_fragment:Mg,morphinstance_vertex:bg,morphcolor_vertex:Tg,morphnormal_vertex:wg,morphtarget_pars_vertex:Ag,morphtarget_vertex:Rg,normal_fragment_begin:yg,normal_fragment_maps:Cg,normal_pars_fragment:Pg,normal_pars_vertex:Lg,normal_vertex:Dg,normalmap_pars_fragment:Ig,clearcoat_normal_fragment_begin:Ug,clearcoat_normal_fragment_maps:Ng,clearcoat_pars_fragment:Fg,iridescence_pars_fragment:Og,opaque_fragment:Hg,packing:Bg,premultiplied_alpha_fragment:Gg,project_vertex:kg,dithering_fragment:zg,dithering_pars_fragment:Vg,roughnessmap_fragment:Wg,roughnessmap_pars_fragment:Xg,shadowmap_pars_fragment:$g,shadowmap_pars_vertex:Kg,shadowmap_vertex:Yg,shadowmask_pars_fragment:qg,skinbase_vertex:Zg,skinning_pars_vertex:jg,skinning_vertex:Qg,skinnormal_vertex:Jg,specularmap_fragment:e_,specularmap_pars_fragment:t_,tonemapping_fragment:n_,tonemapping_pars_fragment:r_,transmission_fragment:o_,transmission_pars_fragment:i_,uv_pars_fragment:a_,uv_pars_vertex:s_,uv_vertex:l_,worldpos_vertex:c_,background_vert:f_,background_frag:u_,backgroundCube_vert:d_,backgroundCube_frag:h_,cube_vert:p_,cube_frag:m_,depth_vert:g_,depth_frag:__,distance_vert:v_,distance_frag:x_,equirect_vert:S_,equirect_frag:E_,linedashed_vert:M_,linedashed_frag:b_,meshbasic_vert:T_,meshbasic_frag:w_,meshlambert_vert:A_,meshlambert_frag:R_,meshmatcap_vert:y_,meshmatcap_frag:C_,meshnormal_vert:P_,meshnormal_frag:L_,meshphong_vert:D_,meshphong_frag:I_,meshphysical_vert:U_,meshphysical_frag:N_,meshtoon_vert:F_,meshtoon_frag:O_,points_vert:H_,points_frag:B_,shadow_vert:G_,shadow_frag:k_,sprite_vert:z_,sprite_frag:V_},ce={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new J},probesMax:{value:new J},probesResolution:{value:new J}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},sn={basic:{uniforms:Gt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:Le.meshbasic_vert,fragmentShader:Le.meshbasic_frag},lambert:{uniforms:Gt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new ye(0)},envMapIntensity:{value:1}}]),vertexShader:Le.meshlambert_vert,fragmentShader:Le.meshlambert_frag},phong:{uniforms:Gt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Le.meshphong_vert,fragmentShader:Le.meshphong_frag},standard:{uniforms:Gt([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag},toon:{uniforms:Gt([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new ye(0)}}]),vertexShader:Le.meshtoon_vert,fragmentShader:Le.meshtoon_frag},matcap:{uniforms:Gt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:Le.meshmatcap_vert,fragmentShader:Le.meshmatcap_frag},points:{uniforms:Gt([ce.points,ce.fog]),vertexShader:Le.points_vert,fragmentShader:Le.points_frag},dashed:{uniforms:Gt([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Le.linedashed_vert,fragmentShader:Le.linedashed_frag},depth:{uniforms:Gt([ce.common,ce.displacementmap]),vertexShader:Le.depth_vert,fragmentShader:Le.depth_frag},normal:{uniforms:Gt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:Le.meshnormal_vert,fragmentShader:Le.meshnormal_frag},sprite:{uniforms:Gt([ce.sprite,ce.fog]),vertexShader:Le.sprite_vert,fragmentShader:Le.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Le.background_vert,fragmentShader:Le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Le.backgroundCube_vert,fragmentShader:Le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Le.cube_vert,fragmentShader:Le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Le.equirect_vert,fragmentShader:Le.equirect_frag},distance:{uniforms:Gt([ce.common,ce.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Le.distance_vert,fragmentShader:Le.distance_frag},shadow:{uniforms:Gt([ce.lights,ce.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:Le.shadow_vert,fragmentShader:Le.shadow_frag}};sn.physical={uniforms:Gt([sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag};var Di={r:0,b:0,g:0},W_=new Jt,_d=new Ve;_d.set(-1,0,0,0,1,0,0,0,1);function X_(e,n,t,r,o,i){let a=new ye(0),s=o===!0?0:1,l,c,f=null,u=0,d=null;function h(x){let E=x.isScene===!0?x.background:null;if(E&&E.isTexture){let _=x.backgroundBlurriness>0;E=n.get(E,_)}return E}function g(x){let E=!1,_=h(x);_===null?p(a,s):_&&_.isColor&&(p(_,1),E=!0);let M=e.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,i):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,i),(e.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function S(x,E){let _=h(E);_&&(_.isCubeTexture||_.mapping===wo)?(c===void 0&&(c=new Pt(new Ri(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:Ci(sn.backgroundCube.uniforms),vertexShader:sn.backgroundCube.vertexShader,fragmentShader:sn.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(W_.makeRotationFromEuler(E.backgroundRotation)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(_d),c.material.toneMapped=pt.getTransfer(_.colorSpace)!==it,(f!==_||u!==_.version||d!==e.toneMapping)&&(c.material.needsUpdate=!0,f=_,u=_.version,d=e.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Pt(new Lt(2,2),new an({name:"BackgroundMaterial",uniforms:Ci(sn.background.uniforms),vertexShader:sn.background.vertexShader,fragmentShader:sn.background.fragmentShader,side:zr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=pt.getTransfer(_.colorSpace)!==it,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||u!==_.version||d!==e.toneMapping)&&(l.material.needsUpdate=!0,f=_,u=_.version,d=e.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,E){x.getRGB(Di,$s(e)),t.buffers.color.setClear(Di.r,Di.g,Di.b,E,i)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,E=1){a.set(x),s=E,p(a,s)},getClearAlpha:function(){return s},setClearAlpha:function(x){s=x,p(a,s)},render:g,addToRenderList:S,dispose:m}}function $_(e,n){let t=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},o=d(null),i=o,a=!1;function s(P,D,N,L,H){let B=!1,I=u(P,L,N,D);i!==I&&(i=I,c(i.object)),B=h(P,L,N,H),B&&g(P,L,N,H),H!==null&&n.update(H,e.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,_(P,D,N,L),H!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(H).buffer))}function l(){return e.createVertexArray()}function c(P){return e.bindVertexArray(P)}function f(P){return e.deleteVertexArray(P)}function u(P,D,N,L){let H=L.wireframe===!0,B=r[D.id];B===void 0&&(B={},r[D.id]=B);let I=P.isInstancedMesh===!0?P.id:0,V=B[I];V===void 0&&(V={},B[I]=V);let X=V[N.id];X===void 0&&(X={},V[N.id]=X);let K=X[H];return K===void 0&&(K=d(l()),X[H]=K),K}function d(P){let D=[],N=[],L=[];for(let H=0;H<t;H++)D[H]=0,N[H]=0,L[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:N,attributeDivisors:L,object:P,attributes:{},index:null}}function h(P,D,N,L){let H=i.attributes,B=D.attributes,I=0,V=N.getAttributes();for(let X in V)if(V[X].location>=0){let Q=H[X],ge=B[X];if(ge===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(ge=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(ge=P.instanceColor)),Q===void 0||Q.attribute!==ge||ge&&Q.data!==ge.data)return!0;I++}return i.attributesNum!==I||i.index!==L}function g(P,D,N,L){let H={},B=D.attributes,I=0,V=N.getAttributes();for(let X in V)if(V[X].location>=0){let Q=B[X];Q===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(Q=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(Q=P.instanceColor));let ge={};ge.attribute=Q,Q&&Q.data&&(ge.data=Q.data),H[X]=ge,I++}i.attributes=H,i.attributesNum=I,i.index=L}function S(){let P=i.newAttributes;for(let D=0,N=P.length;D<N;D++)P[D]=0}function p(P){m(P,0)}function m(P,D){let N=i.newAttributes,L=i.enabledAttributes,H=i.attributeDivisors;N[P]=1,L[P]===0&&(e.enableVertexAttribArray(P),L[P]=1),H[P]!==D&&(e.vertexAttribDivisor(P,D),H[P]=D)}function x(){let P=i.newAttributes,D=i.enabledAttributes;for(let N=0,L=D.length;N<L;N++)D[N]!==P[N]&&(e.disableVertexAttribArray(N),D[N]=0)}function E(P,D,N,L,H,B,I){I===!0?e.vertexAttribIPointer(P,D,N,H,B):e.vertexAttribPointer(P,D,N,L,H,B)}function _(P,D,N,L){S();let H=L.attributes,B=N.getAttributes(),I=D.defaultAttributeValues;for(let V in B){let X=B[V];if(X.location>=0){let K=H[V];if(K===void 0&&(V==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),V==="instanceColor"&&P.instanceColor&&(K=P.instanceColor)),K!==void 0){let Q=K.normalized,ge=K.itemSize,xe=n.get(K);if(xe===void 0)continue;let De=xe.buffer,$e=xe.type,Ke=xe.bytesPerElement,q=$e===e.INT||$e===e.UNSIGNED_INT||K.gpuType===Za;if(K.isInterleavedBufferAttribute){let te=K.data,ve=te.stride,Ne=K.offset;if(te.isInstancedInterleavedBuffer){for(let fe=0;fe<X.locationSize;fe++)m(X.location+fe,te.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let fe=0;fe<X.locationSize;fe++)p(X.location+fe);e.bindBuffer(e.ARRAY_BUFFER,De);for(let fe=0;fe<X.locationSize;fe++)E(X.location+fe,ge/X.locationSize,$e,Q,ve*Ke,(Ne+ge/X.locationSize*fe)*Ke,q)}else{if(K.isInstancedBufferAttribute){for(let te=0;te<X.locationSize;te++)m(X.location+te,K.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let te=0;te<X.locationSize;te++)p(X.location+te);e.bindBuffer(e.ARRAY_BUFFER,De);for(let te=0;te<X.locationSize;te++)E(X.location+te,ge/X.locationSize,$e,Q,ge*Ke,ge/X.locationSize*te*Ke,q)}}else if(I!==void 0){let Q=I[V];if(Q!==void 0)switch(Q.length){case 2:e.vertexAttrib2fv(X.location,Q);break;case 3:e.vertexAttrib3fv(X.location,Q);break;case 4:e.vertexAttrib4fv(X.location,Q);break;default:e.vertexAttrib1fv(X.location,Q)}}}}x()}function M(){w();for(let P in r){let D=r[P];for(let N in D){let L=D[N];for(let H in L){let B=L[H];for(let I in B)f(B[I].object),delete B[I];delete L[H]}}delete r[P]}}function T(P){if(r[P.id]===void 0)return;let D=r[P.id];for(let N in D){let L=D[N];for(let H in L){let B=L[H];for(let I in B)f(B[I].object),delete B[I];delete L[H]}}delete r[P.id]}function A(P){for(let D in r){let N=r[D];for(let L in N){let H=N[L];if(H[P.id]===void 0)continue;let B=H[P.id];for(let I in B)f(B[I].object),delete B[I];delete H[P.id]}}}function v(P){for(let D in r){let N=r[D],L=P.isInstancedMesh===!0?P.id:0,H=N[L];if(H!==void 0){for(let B in H){let I=H[B];for(let V in I)f(I[V].object),delete I[V];delete H[B]}delete N[L],Object.keys(N).length===0&&delete r[D]}}}function w(){y(),a=!0,i!==o&&(i=o,c(i.object))}function y(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:s,reset:w,resetDefaultState:y,dispose:M,releaseStatesOfGeometry:T,releaseStatesOfObject:v,releaseStatesOfProgram:A,initAttributes:S,enableAttribute:p,disableUnusedAttributes:x}}function K_(e,n,t){let r;function o(l){r=l}function i(l,c){e.drawArrays(r,l,c),t.update(c,r,1)}function a(l,c,f){f!==0&&(e.drawArraysInstanced(r,l,c,f),t.update(c,r,f))}function s(l,c,f){if(f===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,l,0,c,0,f);let d=0;for(let h=0;h<f;h++)d+=c[h];t.update(d,r,1)}this.setMode=o,this.render=i,this.renderInstances=a,this.renderMultiDraw=s}function Y_(e,n,t,r){let o;function i(){if(o!==void 0)return o;if(n.has("EXT_texture_filter_anisotropic")===!0){let A=n.get("EXT_texture_filter_anisotropic");o=e.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function a(A){return!(A!==rn&&r.convert(A)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(A){let v=A===An&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(A!==jt&&A!==Fn&&!v&&r.convert(A)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(A){if(A==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(Qe("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&Qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let h=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),x=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),E=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),M=e.getParameter(e.MAX_SAMPLES),T=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:i,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:s,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:g,maxTextureSize:S,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:E,maxFragmentUniforms:_,maxSamples:M,samples:T}}function q_(e){let n=this,t=null,r=0,o=!1,i=!1,a=new Pu,s=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let h=u.length!==0||d||r!==0||o;return o=d,r=u.length,h},this.beginShadows=function(){i=!0,f(null)},this.endShadows=function(){i=!1},this.setGlobalState=function(u,d){t=f(u,d,0)},this.setState=function(u,d,h){let g=u.clippingPlanes,S=u.clipIntersection,p=u.clipShadows,m=e.get(u);if(!o||g===null||g.length===0||i&&!p)i?f(null):c();else{let x=i?0:r,E=x*4,_=m.clippingState||null;l.value=_,_=f(g,d,E,h);for(let M=0;M!==E;++M)_[M]=t[M];m.clippingState=_,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=r>0),n.numPlanes=r,n.numIntersection=0}function f(u,d,h,g){let S=u!==null?u.length:0,p=null;if(S!==0){if(p=l.value,g!==!0||p===null){let m=h+S*4,x=d.matrixWorldInverse;s.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let E=0,_=h;E!==S;++E,_+=4)a.copy(u[E]).applyMatrix4(x,s),a.normal.toArray(p,_),p[_+3]=a.constant}l.value=p,l.needsUpdate=!0}return n.numPlanes=S,n.numIntersection=0,p}}var Zr=4,Z_=6,j_=20,Q_=256,Do=new Ys,Yu=new ye,el=null,tl=0,nl=0,rl=!1,J_=new J,vr=new J,Ui=class{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(n,t=0,r=.1,o=100,i={}){let{size:a=256,position:s=J_}=i;el=this._renderer.getRenderTarget(),tl=this._renderer.getActiveCubeFace(),nl=this._renderer.getActiveMipmapLevel(),rl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(n,r,o,l,s),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ju(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodMeshes.length;n++)this._lodMeshes[n].geometry.dispose()}_cleanup(n){this._renderer.setRenderTarget(el,tl,nl),this._renderer.xr.enabled=rl,n.scissorTest=!1,qr(n,0,0,n.width,n.height)}_fromTexture(n,t){n.mapping===Wr||n.mapping===dr?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),el=this._renderer.getRenderTarget(),tl=this._renderer.getActiveCubeFace(),nl=this._renderer.getActiveMipmapLevel(),rl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let r=t||this._allocateTargets();return this._textureToCubeUV(n,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){let n=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:Et,minFilter:Et,generateMipmaps:!1,type:An,format:rn,colorSpace:Is,depthBuffer:!1},o=qu(n,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qu(n,t,r);let{_lodMax:i}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=ev(i)),this._blurMaterial=nv(i,n,t),this._ggxMaterial=tv(i,n,t)}return o}_compileMaterial(n){let t=new Pt(new Mt,n);this._renderer.compile(t,Do)}_sceneToCubeUV(n,t,r,o,i){let l=new Po(90,1,t,r),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,h=u.toneMapping;u.getClearColor(Yu),u.toneMapping=pn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(o),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Pt(new Ri,new Lu({name:"PMREM.Background",side:Wt,depthWrite:!1,depthTest:!1})));let S=this._backgroundBox,p=S.material,m=!1,x=n.background;x?x.isColor&&(p.color.copy(x),n.background=null,m=!0):(p.color.copy(Yu),m=!0);for(let E=0;E<6;E++){let _=E%3;_===0?(l.up.set(0,c[E],0),l.position.set(i.x,i.y,i.z),l.lookAt(i.x+f[E],i.y,i.z)):_===1?(l.up.set(0,0,c[E]),l.position.set(i.x,i.y,i.z),l.lookAt(i.x,i.y+f[E],i.z)):(l.up.set(0,c[E],0),l.position.set(i.x,i.y,i.z),l.lookAt(i.x,i.y,i.z+f[E]));let M=this._cubeSize;qr(o,_*M,E>2?M:0,M,M),u.setRenderTarget(o),m&&u.render(S,l),u.render(n,l)}u.toneMapping=h,u.autoClear=d,n.background=x}_textureToCubeUV(n,t){let r=this._renderer,o=n.mapping===Wr||n.mapping===dr;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=ju()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zu());let i=o?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let s=i.uniforms;s.envMap.value=n;let l=this._cubeSize;qr(t,0,0,3*l,2*l),r.setRenderTarget(t),r.render(a,Do)}_applyPMREM(n){let t=this._renderer,r=t.autoClear;t.autoClear=!1;let o=this._lodMeshes.length;for(let i=1;i<o;i++)this._applyGGXFilter(n,i-1,i);t.autoClear=r}_applyGGXFilter(n,t,r){let o=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,s=this._lodMeshes[r];s.material=a;let l=a.uniforms,c=r/(this._lodMeshes.length-1),f=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-f*f),d=c*1.25,h=u*d,{_lodMax:g}=this,S=this._sizeLods[r],p=3*S*(r>g-Zr?r-g+Zr:0),m=4*(this._cubeSize-S);l.envMap.value=n.texture,l.roughness.value=h,l.mipInt.value=g-t,qr(i,p,m,3*S,2*S),o.setRenderTarget(i),o.render(s,Do),l.envMap.value=i.texture,l.roughness.value=0,l.mipInt.value=g-r,qr(n,p,m,3*S,2*S),o.setRenderTarget(n),o.render(s,Do)}_blur(n,t,r,o){let i=this._pingPongRenderTarget,a=Math.min(o,Math.PI)/Math.SQRT2;this._blurPass(n,i,t,r,a),this._blurPass(i,n,r,r,a)}_blurPass(n,t,r,o,i){let a=this._renderer,s=this._blurMaterial,l=this._lodMeshes[o];l.material=s;let c=s.uniforms;c.envMap.value=n.texture,c.sigma.value=i,c.mipInt.value=this._lodMax-r;let f=this._sizeLods[o],u=3*f*(o>this._lodMax-Zr?o-this._lodMax+Zr:0),d=4*(this._cubeSize-f);qr(t,u,d,3*f,2*f),a.setRenderTarget(t),a.render(l,Do)}};function ev(e){let n=[],t=[],r=e,o=e-Zr+1+Z_;for(let i=0;i<o;i++){let a=Math.pow(2,r);n.push(a);let s=1/(a-2),l=-s,c=1+s,f=[l,l,c,l,c,c,l,l,c,c,l,c],u=6,d=6,h=3,g=new Float32Array(h*d*u),S=new Float32Array(h*d*u);for(let m=0;m<u;m++){let x=m%3*2/3-1,E=m>2?0:-1,_=[x,E,0,x+2/3,E,0,x+2/3,E+1,0,x,E,0,x+2/3,E+1,0,x,E+1,0];g.set(_,h*d*m);for(let M=0;M<d;M++){let T=f[M*2]*2-1,A=f[M*2+1]*2-1;m===0?vr.set(1,A,T):m===1?vr.set(-T,1,-A):m===2?vr.set(-T,A,1):m===3?vr.set(-1,A,-T):m===4?vr.set(-T,-1,A):vr.set(T,A,-1),vr.toArray(S,(m*d+M)*h)}}let p=new Mt;p.setAttribute("position",new Ue(g,h)),p.setAttribute("outputDirection",new Ue(S,h)),t.push(new Pt(p,null)),r>Zr&&r--}return{lodMeshes:t,sizeLods:n}}function qu(e,n,t){let r=new on(e,n,t);return r.texture.mapping=wo,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function qr(e,n,t,r,o){e.viewport.set(n,t,r,o),e.scissor.set(n,t,r,o)}function tv(e,n,t){return new an({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Q_,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Fi(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:wn,depthTest:!1,depthWrite:!1})}function nv(e,n,t){return new an({name:"SphericalGaussianBlur",defines:{SAMPLES:j_,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Fi(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:wn,depthTest:!1,depthWrite:!1})}function Zu(){return new an({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fi(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:wn,depthTest:!1,depthWrite:!1})}function ju(){return new an({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fi(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wn,depthTest:!1,depthWrite:!1})}function Fi(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Ni=class extends on{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;let r={width:n,height:n,depth:1},o=[r,r,r,r,r,r];this.texture=new Vs(o),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let r={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},o=new Ri(5,5,5),i=new an({name:"CubemapFromEquirect",uniforms:Ci(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Wt,blending:wn});i.uniforms.tEquirect.value=t;let a=new Pt(o,i),s=t.minFilter;return t.minFilter===Zt&&(t.minFilter=Et),new Fu(1,10,this).update(n,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(n,t=!0,r=!0,o=!0){let i=n.getRenderTarget();for(let a=0;a<6;a++)n.setRenderTarget(this,a),n.clear(t,r,o);n.setRenderTarget(i)}};function rv(e){let n=new WeakMap,t=new WeakMap,r=null;function o(d,h=!1){return d==null?null:h?a(d):i(d)}function i(d){if(d&&d.isTexture){let h=d.mapping;if(h===di||h===hi)if(n.has(d)){let g=n.get(d).texture;return s(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let S=new Ni(g.height);return S.fromEquirectangularTexture(e,d),n.set(d,S),d.addEventListener("dispose",c),s(S.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture){let h=d.mapping,g=h===di||h===hi,S=h===Wr||h===dr;if(g||S){let p=t.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return r===null&&(r=new Ui(e)),p=g?r.fromEquirectangular(d,p):r.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let x=d.image;return g&&x&&x.height>0||S&&x&&l(x)?(r===null&&(r=new Ui(e)),p=g?r.fromEquirectangular(d):r.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",f),p.texture):null}}}return d}function s(d,h){return h===di?d.mapping=Wr:h===hi&&(d.mapping=dr),d}function l(d){let h=0,g=6;for(let S=0;S<g;S++)d[S]!==void 0&&h++;return h===g}function c(d){let h=d.target;h.removeEventListener("dispose",c);let g=n.get(h);g!==void 0&&(n.delete(h),g.dispose())}function f(d){let h=d.target;h.removeEventListener("dispose",f);let g=t.get(h);g!==void 0&&(t.delete(h),g.dispose())}function u(){n=new WeakMap,t=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:o,dispose:u}}function ov(e){let n={};function t(r){if(n[r]!==void 0)return n[r];let o=e.getExtension(r);return n[r]=o,o}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){let o=t(r);return o===null&&Su("WebGLRenderer: "+r+" extension not supported."),o}}}function iv(e,n,t,r){let o={},i=new WeakMap;function a(u){let d=u.target;d.index!==null&&n.remove(d.index);for(let g in d.attributes)n.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete o[d.id];let h=i.get(d);h&&(n.remove(h),i.delete(d)),r.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function s(u,d){return o[d.id]===!0||(d.addEventListener("dispose",a),o[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let h in d)n.update(d[h],e.ARRAY_BUFFER)}function c(u){let d=[],h=u.index,g=u.attributes.position,S=0;if(g===void 0)return;if(h!==null){let x=h.array;S=h.version;for(let E=0,_=x.length;E<_;E+=3){let M=x[E+0],T=x[E+1],A=x[E+2];d.push(M,T,T,A,A,M)}}else{let x=g.array;S=g.version;for(let E=0,_=x.length/3-1;E<_;E+=3){let M=E+0,T=E+1,A=E+2;d.push(M,T,T,A,A,M)}}let p=new(g.count>=65535?Cu:yu)(d,1);p.version=S;let m=i.get(u);m&&n.remove(m),i.set(u,p)}function f(u){let d=i.get(u);if(d){let h=u.index;h!==null&&d.version<h.version&&c(u)}else c(u);return i.get(u)}return{get:s,update:l,getWireframeAttribute:f}}function av(e,n,t){let r;function o(u){r=u}let i,a;function s(u){i=u.type,a=u.bytesPerElement}function l(u,d){e.drawElements(r,d,i,u*a),t.update(d,r,1)}function c(u,d,h){h!==0&&(e.drawElementsInstanced(r,d,i,u*a,h),t.update(d,r,h))}function f(u,d,h){if(h===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,d,0,i,u,0,h);let S=0;for(let p=0;p<h;p++)S+=d[p];t.update(S,r,1)}this.setMode=o,this.setIndex=s,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function sv(e){let n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(i,a,s){switch(t.calls++,a){case e.TRIANGLES:t.triangles+=s*(i/3);break;case e.LINES:t.lines+=s*(i/2);break;case e.LINE_STRIP:t.lines+=s*(i-1);break;case e.LINE_LOOP:t.lines+=s*i;break;case e.POINTS:t.points+=s*i;break;default:ct("WebGLInfo: Unknown draw mode:",a);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:o,update:r}}function lv(e,n,t){let r=new WeakMap,o=new Dt;function i(a,s,l){let c=a.morphTargetInfluences,f=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,u=f!==void 0?f.length:0,d=r.get(s);if(d===void 0||d.count!==u){let w=function(){A.dispose(),r.delete(s),s.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let h=s.morphAttributes.position!==void 0,g=s.morphAttributes.normal!==void 0,S=s.morphAttributes.color!==void 0,p=s.morphAttributes.position||[],m=s.morphAttributes.normal||[],x=s.morphAttributes.color||[],E=0;h===!0&&(E=1),g===!0&&(E=2),S===!0&&(E=3);let _=s.attributes.position.count*E,M=1;_>n.maxTextureSize&&(M=Math.ceil(_/n.maxTextureSize),_=n.maxTextureSize);let T=new Float32Array(_*M*4*u),A=new Kr(T,_,M,u);A.type=Fn,A.needsUpdate=!0;let v=E*4;for(let y=0;y<u;y++){let P=p[y],D=m[y],N=x[y],L=_*M*4*y;for(let H=0;H<P.count;H++){let B=H*v;h===!0&&(o.fromBufferAttribute(P,H),T[L+B+0]=o.x,T[L+B+1]=o.y,T[L+B+2]=o.z,T[L+B+3]=0),g===!0&&(o.fromBufferAttribute(D,H),T[L+B+4]=o.x,T[L+B+5]=o.y,T[L+B+6]=o.z,T[L+B+7]=0),S===!0&&(o.fromBufferAttribute(N,H),T[L+B+8]=o.x,T[L+B+9]=o.y,T[L+B+10]=o.z,T[L+B+11]=N.itemSize===4?o.w:1)}}d={count:u,texture:A,size:new et(_,M)},r.set(s,d),s.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,t);else{let h=0;for(let S=0;S<c.length;S++)h+=c[S];let g=s.morphTargetsRelative?1:1-h;l.getUniforms().setValue(e,"morphTargetBaseInfluence",g),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:i}}function cv(e,n,t,r,o){let i=new WeakMap;function a(c){let f=o.render.frame,u=c.geometry,d=n.get(c,u);if(i.get(d)!==f&&(n.update(d),i.set(d,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),i.get(c)!==f&&(t.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,e.ARRAY_BUFFER),i.set(c,f))),c.isSkinnedMesh){let h=c.skeleton;i.get(h)!==f&&(h.update(),i.set(h,f))}return d}function s(){i=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),r.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:s}}var fv={[Va]:"LINEAR_TONE_MAPPING",[Wa]:"REINHARD_TONE_MAPPING",[Xa]:"CINEON_TONE_MAPPING",[$a]:"ACES_FILMIC_TONE_MAPPING",[Ya]:"AGX_TONE_MAPPING",[qa]:"NEUTRAL_TONE_MAPPING",[Ka]:"CUSTOM_TONE_MAPPING"};function uv(e,n,t,r,o,i){let a=new on(n,t,{type:e,depthBuffer:o,stencilBuffer:i,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,l=null,c=new Mt;c.setAttribute("position",new en([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new en([0,2,0,0,2,0],2));let f=new Uu({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Pt(c,f),d=new Ys(-1,1,1,-1,0,1),h=null,g=null,S=!1,p,m=null,x=[],E=!1;this.setSize=function(_,M){a.setSize(_,M),s!==null&&s.setSize(_,M),l!==null&&l.setSize(_,M);for(let T=0;T<x.length;T++){let A=x[T];A.setSize&&A.setSize(_,M)}},this.setEffects=function(_){x=_,E=x.length>0&&x[0].isRenderPass===!0;let M=a.width,T=a.height;x.length>0&&s===null&&(s=new on(M,T,{type:An,depthBuffer:!1,stencilBuffer:!1}),l=new on(M,T,{type:An,depthBuffer:!1,stencilBuffer:!1}));for(let A=0;A<x.length;A++){let v=x[A];v.setSize&&v.setSize(M,T)}},this.begin=function(_,M){if(S||_.toneMapping===pn&&x.length===0)return!1;if(m=M,M!==null){let T=M.width,A=M.height;(a.width!==T||a.height!==A)&&this.setSize(T,A)}return E===!1&&_.setRenderTarget(a),p=_.toneMapping,_.toneMapping=pn,!0},this.hasRenderPass=function(){return E},this.end=function(_,M){_.toneMapping=p,S=!0;let T=a,A=s;for(let v=0;v<x.length;v++){let w=x[v];w.enabled!==!1&&(w.render(_,A,T,M),w.needsSwap!==!1&&(T=A,A=A===s?l:s))}if(h!==_.outputColorSpace||g!==_.toneMapping){h=_.outputColorSpace,g=_.toneMapping,f.defines={},pt.getTransfer(h)===it&&(f.defines.SRGB_TRANSFER="");let v=fv[g];v&&(f.defines[v]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=T.texture,_.setRenderTarget(m),_.render(u,d),m=null,S=!1},this.isCompositing=function(){return S},this.dispose=function(){a.dispose(),s!==null&&s.dispose(),l!==null&&l.dispose(),c.dispose(),f.dispose()}}var vd=new wu,al=new Co(1,1),xd=new Kr,Sd=new Au,Ed=new Vs,Qu=[],Ju=[],ed=new Float32Array(16),td=new Float32Array(9),nd=new Float32Array(4);function Qr(e,n,t){let r=e[0];if(r<=0||r>0)return e;let o=n*t,i=Qu[o];if(i===void 0&&(i=new Float32Array(o),Qu[o]=i),n!==0){r.toArray(i,0);for(let a=1,s=0;a!==n;++a)s+=t,e[a].toArray(i,s)}return i}function wt(e,n){if(e.length!==n.length)return!1;for(let t=0,r=e.length;t<r;t++)if(e[t]!==n[t])return!1;return!0}function At(e,n){for(let t=0,r=n.length;t<r;t++)e[t]=n[t]}function Oi(e,n){let t=Ju[n];t===void 0&&(t=new Int32Array(n),Ju[n]=t);for(let r=0;r!==n;++r)t[r]=e.allocateTextureUnit();return t}function dv(e,n){let t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function hv(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(wt(t,n))return;e.uniform2fv(this.addr,n),At(t,n)}}function pv(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(wt(t,n))return;e.uniform3fv(this.addr,n),At(t,n)}}function mv(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(wt(t,n))return;e.uniform4fv(this.addr,n),At(t,n)}}function gv(e,n){let t=this.cache,r=n.elements;if(r===void 0){if(wt(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),At(t,n)}else{if(wt(t,r))return;nd.set(r),e.uniformMatrix2fv(this.addr,!1,nd),At(t,r)}}function _v(e,n){let t=this.cache,r=n.elements;if(r===void 0){if(wt(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),At(t,n)}else{if(wt(t,r))return;td.set(r),e.uniformMatrix3fv(this.addr,!1,td),At(t,r)}}function vv(e,n){let t=this.cache,r=n.elements;if(r===void 0){if(wt(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),At(t,n)}else{if(wt(t,r))return;ed.set(r),e.uniformMatrix4fv(this.addr,!1,ed),At(t,r)}}function xv(e,n){let t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function Sv(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(wt(t,n))return;e.uniform2iv(this.addr,n),At(t,n)}}function Ev(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(wt(t,n))return;e.uniform3iv(this.addr,n),At(t,n)}}function Mv(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(wt(t,n))return;e.uniform4iv(this.addr,n),At(t,n)}}function bv(e,n){let t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function Tv(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(wt(t,n))return;e.uniform2uiv(this.addr,n),At(t,n)}}function wv(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(wt(t,n))return;e.uniform3uiv(this.addr,n),At(t,n)}}function Av(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(wt(t,n))return;e.uniform4uiv(this.addr,n),At(t,n)}}function Rv(e,n,t){let r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(e.uniform1i(this.addr,o),r[0]=o);let i;this.type===e.SAMPLER_2D_SHADOW?(al.compareFunction=t.isReversedDepthBuffer()?Ti:bi,i=al):i=vd,t.setTexture2D(n||i,o)}function yv(e,n,t){let r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(e.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(n||Sd,o)}function Cv(e,n,t){let r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(e.uniform1i(this.addr,o),r[0]=o),t.setTextureCube(n||Ed,o)}function Pv(e,n,t){let r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(e.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(n||xd,o)}function Lv(e){switch(e){case 5126:return dv;case 35664:return hv;case 35665:return pv;case 35666:return mv;case 35674:return gv;case 35675:return _v;case 35676:return vv;case 5124:case 35670:return xv;case 35667:case 35671:return Sv;case 35668:case 35672:return Ev;case 35669:case 35673:return Mv;case 5125:return bv;case 36294:return Tv;case 36295:return wv;case 36296:return Av;case 35678:case 36198:case 36298:case 36306:case 35682:return Rv;case 35679:case 36299:case 36307:return yv;case 35680:case 36300:case 36308:case 36293:return Cv;case 36289:case 36303:case 36311:case 36292:return Pv}}function Dv(e,n){e.uniform1fv(this.addr,n)}function Iv(e,n){let t=Qr(n,this.size,2);e.uniform2fv(this.addr,t)}function Uv(e,n){let t=Qr(n,this.size,3);e.uniform3fv(this.addr,t)}function Nv(e,n){let t=Qr(n,this.size,4);e.uniform4fv(this.addr,t)}function Fv(e,n){let t=Qr(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function Ov(e,n){let t=Qr(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function Hv(e,n){let t=Qr(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function Bv(e,n){e.uniform1iv(this.addr,n)}function Gv(e,n){e.uniform2iv(this.addr,n)}function kv(e,n){e.uniform3iv(this.addr,n)}function zv(e,n){e.uniform4iv(this.addr,n)}function Vv(e,n){e.uniform1uiv(this.addr,n)}function Wv(e,n){e.uniform2uiv(this.addr,n)}function Xv(e,n){e.uniform3uiv(this.addr,n)}function $v(e,n){e.uniform4uiv(this.addr,n)}function Kv(e,n,t){let r=this.cache,o=n.length,i=Oi(t,o);wt(r,i)||(e.uniform1iv(this.addr,i),At(r,i));let a;this.type===e.SAMPLER_2D_SHADOW?a=al:a=vd;for(let s=0;s!==o;++s)t.setTexture2D(n[s]||a,i[s])}function Yv(e,n,t){let r=this.cache,o=n.length,i=Oi(t,o);wt(r,i)||(e.uniform1iv(this.addr,i),At(r,i));for(let a=0;a!==o;++a)t.setTexture3D(n[a]||Sd,i[a])}function qv(e,n,t){let r=this.cache,o=n.length,i=Oi(t,o);wt(r,i)||(e.uniform1iv(this.addr,i),At(r,i));for(let a=0;a!==o;++a)t.setTextureCube(n[a]||Ed,i[a])}function Zv(e,n,t){let r=this.cache,o=n.length,i=Oi(t,o);wt(r,i)||(e.uniform1iv(this.addr,i),At(r,i));for(let a=0;a!==o;++a)t.setTexture2DArray(n[a]||xd,i[a])}function jv(e){switch(e){case 5126:return Dv;case 35664:return Iv;case 35665:return Uv;case 35666:return Nv;case 35674:return Fv;case 35675:return Ov;case 35676:return Hv;case 5124:case 35670:return Bv;case 35667:case 35671:return Gv;case 35668:case 35672:return kv;case 35669:case 35673:return zv;case 5125:return Vv;case 36294:return Wv;case 36295:return Xv;case 36296:return $v;case 35678:case 36198:case 36298:case 36306:case 35682:return Kv;case 35679:case 36299:case 36307:return Yv;case 35680:case 36300:case 36308:case 36293:return qv;case 36289:case 36303:case 36311:case 36292:return Zv}}var sl=class{constructor(n,t,r){this.id=n,this.addr=r,this.cache=[],this.type=t.type,this.setValue=Lv(t.type)}},ll=class{constructor(n,t,r){this.id=n,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jv(t.type)}},cl=class{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,r){let o=this.seq;for(let i=0,a=o.length;i!==a;++i){let s=o[i];s.setValue(n,t[s.id],r)}}},ol=/(\w+)(\])?(\[|\.)?/g;function rd(e,n){e.seq.push(n),e.map[n.id]=n}function Qv(e,n,t){let r=e.name,o=r.length;for(ol.lastIndex=0;;){let i=ol.exec(r),a=ol.lastIndex,s=i[1],l=i[2]==="]",c=i[3];if(l&&(s=s|0),c===void 0||c==="["&&a+2===o){rd(t,c===void 0?new sl(s,e,n):new ll(s,e,n));break}else{let u=t.map[s];u===void 0&&(u=new cl(s),rd(t,u)),t=u}}}var jr=class{constructor(n,t){this.seq=[],this.map={};let r=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let a=0;a<r;++a){let s=n.getActiveUniform(t,a),l=n.getUniformLocation(t,s.name);Qv(s,l,this)}let o=[],i=[];for(let a of this.seq)a.type===n.SAMPLER_2D_SHADOW||a.type===n.SAMPLER_CUBE_SHADOW||a.type===n.SAMPLER_2D_ARRAY_SHADOW?o.push(a):i.push(a);o.length>0&&(this.seq=o.concat(i))}setValue(n,t,r,o){let i=this.map[t];i!==void 0&&i.setValue(n,r,o)}setOptional(n,t,r){let o=t[r];o!==void 0&&this.setValue(n,r,o)}static upload(n,t,r,o){for(let i=0,a=t.length;i!==a;++i){let s=t[i],l=r[s.id];l.needsUpdate!==!1&&s.setValue(n,l.value,o)}}static seqWithValue(n,t){let r=[];for(let o=0,i=n.length;o!==i;++o){let a=n[o];a.id in t&&r.push(a)}return r}};function od(e,n,t){let r=e.createShader(n);return e.shaderSource(r,t),e.compileShader(r),r}var Jv=37297,ex=0;function tx(e,n){let t=e.split(`
`),r=[],o=Math.max(n-6,0),i=Math.min(n+6,t.length);for(let a=o;a<i;a++){let s=a+1;r.push(`${s===n?">":" "} ${s}: ${t[a]}`)}return r.join(`
`)}var id=new Ve;function nx(e){pt._getMatrix(id,pt.workingColorSpace,e);let n=`mat3( ${id.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(e)){case Us:return[n,"LinearTransferOETF"];case it:return[n,"sRGBTransferOETF"];default:return Qe("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function ad(e,n,t){let r=e.getShaderParameter(n,e.COMPILE_STATUS),i=(e.getShaderInfoLog(n)||"").trim();if(r&&i==="")return"";let a=/ERROR: 0:(\d+)/.exec(i);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+i+`

`+tx(e.getShaderSource(n),s)}else return i}function rx(e,n){let t=nx(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var ox={[Va]:"Linear",[Wa]:"Reinhard",[Xa]:"Cineon",[$a]:"ACESFilmic",[Ya]:"AgX",[qa]:"Neutral",[Ka]:"Custom"};function ix(e,n){let t=ox[n];return t===void 0?(Qe("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ii=new J;function ax(){pt.getLuminanceCoefficients(Ii);let e=Ii.x.toFixed(4),n=Ii.y.toFixed(4),t=Ii.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sx(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Uo).join(`
`)}function lx(e){let n=[];for(let t in e){let r=e[t];r!==!1&&n.push("#define "+t+" "+r)}return n.join(`
`)}function cx(e,n){let t={},r=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){let i=e.getActiveAttrib(n,o),a=i.name,s=1;i.type===e.FLOAT_MAT2&&(s=2),i.type===e.FLOAT_MAT3&&(s=3),i.type===e.FLOAT_MAT4&&(s=4),t[a]={type:i.type,location:e.getAttribLocation(n,a),locationSize:s}}return t}function Uo(e){return e!==""}function sd(e,n){let t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,n.numSunLights).replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,n.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function ld(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}var fx=/^[ \t]*#include +<([\w\d./]+)>/gm;function fl(e){return e.replace(fx,dx)}var ux=new Map;function dx(e,n){let t=Le[n];if(t===void 0){let r=ux.get(n);if(r!==void 0)t=Le[r],Qe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,r);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+n+">")}return fl(t)}var hx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cd(e){return e.replace(hx,px)}function px(e,n,t,r){let o="";for(let i=parseInt(n);i<parseInt(t);i++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+i+" ]").replace(/UNROLLED_LOOP_INDEX/g,i);return o}function fd(e){let n=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?n+=`
#define HIGH_PRECISION`:e.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}var mx={[bo]:"SHADOWMAP_TYPE_PCF",[kr]:"SHADOWMAP_TYPE_VSM"};function gx(e){return mx[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var _x={[Wr]:"ENVMAP_TYPE_CUBE",[dr]:"ENVMAP_TYPE_CUBE",[wo]:"ENVMAP_TYPE_CUBE_UV"};function vx(e){return e.envMap===!1?"ENVMAP_TYPE_CUBE":_x[e.envMapMode]||"ENVMAP_TYPE_CUBE"}var xx={[dr]:"ENVMAP_MODE_REFRACTION"};function Sx(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":xx[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ex={[eu]:"ENVMAP_BLENDING_MULTIPLY",[tu]:"ENVMAP_BLENDING_MIX",[nu]:"ENVMAP_BLENDING_ADD"};function Mx(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":Ex[e.combine]||"ENVMAP_BLENDING_NONE"}function bx(e){let n=e.envMapCubeUVHeight;if(n===null)return null;let t=Math.log2(n)-2,r=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function Tx(e,n,t,r){let o=e.getContext(),i=t.defines,a=t.vertexShader,s=t.fragmentShader,l=gx(t),c=vx(t),f=Sx(t),u=Mx(t),d=bx(t),h=sx(t),g=lx(i),S=o.createProgram(),p,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Uo).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Uo).join(`
`),m.length>0&&(m+=`
`)):(p=[fd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Uo).join(`
`),m=[fd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pn?"#define TONE_MAPPING":"",t.toneMapping!==pn?Le.tonemapping_pars_fragment:"",t.toneMapping!==pn?ix("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Le.colorspace_pars_fragment,rx("linearToOutputTexel",t.outputColorSpace),ax(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Uo).join(`
`)),a=fl(a),a=sd(a,t),a=ld(a,t),s=fl(s),s=sd(s,t),s=ld(s,t),a=cd(a),s=cd(s),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Fs?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fs?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let E=x+p+a,_=x+m+s,M=od(o,o.VERTEX_SHADER,E),T=od(o,o.FRAGMENT_SHADER,_);o.attachShader(S,M),o.attachShader(S,T),t.index0AttributeName!==void 0?o.bindAttribLocation(S,0,t.index0AttributeName):t.hasPositionAttribute===!0&&o.bindAttribLocation(S,0,"position"),o.linkProgram(S);function A(P){if(e.debug.checkShaderErrors){let D=o.getProgramInfoLog(S)||"",N=o.getShaderInfoLog(M)||"",L=o.getShaderInfoLog(T)||"",H=D.trim(),B=N.trim(),I=L.trim(),V=!0,X=!0;if(o.getProgramParameter(S,o.LINK_STATUS)===!1)if(V=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(o,S,M,T);else{let K=ad(o,M,"vertex"),Q=ad(o,T,"fragment");ct("WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(S,o.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+H+`
`+K+`
`+Q)}else H!==""?Qe("WebGLProgram: Program Info Log:",H):(B===""||I==="")&&(X=!1);X&&(P.diagnostics={runnable:V,programLog:H,vertexShader:{log:B,prefix:p},fragmentShader:{log:I,prefix:m}})}o.deleteShader(M),o.deleteShader(T),v=new jr(o,S),w=cx(o,S)}let v;this.getUniforms=function(){return v===void 0&&A(this),v};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=o.getProgramParameter(S,Jv)),y},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(S),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ex++,this.cacheKey=n,this.usedTimes=1,this.program=S,this.vertexShader=M,this.fragmentShader=T,this}var wx=0,ul=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n,t,r){let o=this._getShaderCacheForMaterial(n);return o.has(t)===!1&&(o.add(t),t.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(n){let t=this.materialCache.get(n);for(let r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(n),this}getVertexShaderStage(n){return this._getShaderStage(n.vertexShader)}getFragmentShaderStage(n){return this._getShaderStage(n.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){let t=this.materialCache,r=t.get(n);return r===void 0&&(r=new Set,t.set(n,r)),r}_getShaderStage(n){let t=this.shaderCache,r=t.get(n);return r===void 0&&(r=new dl(n),t.set(n,r)),r}},dl=class{constructor(n){this.id=wx++,this.code=n,this.usedTimes=0}};function Ax(e){return e===mr||e===Ei||e===Mi}function Rx(e,n,t,r,o,i){let a=new Ru,s=new ul,l=new Set,c=[],f=new Map,u=r.logarithmicDepthBuffer,d=r.precision,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return l.add(v),v===0?"uv":`uv${v}`}function S(v,w,y,P,D,N){let L=P.fog,H=D.geometry,B=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,I=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,V=n.get(v.envMap||B,I),X=V&&V.mapping===wo?V.image.height:null,K=h[v.type];v.precision!==null&&(d=r.getMaxPrecision(v.precision),d!==v.precision&&Qe("WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));let Q=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ge=Q!==void 0?Q.length:0,xe=0;H.morphAttributes.position!==void 0&&(xe=1),H.morphAttributes.normal!==void 0&&(xe=2),H.morphAttributes.color!==void 0&&(xe=3);let De,$e,Ke,q;if(K){let st=sn[K];De=st.vertexShader,$e=st.fragmentShader}else{De=v.vertexShader,$e=v.fragmentShader;let st=s.getVertexShaderStage(v),Ze=s.getFragmentShaderStage(v);s.update(v,st,Ze),Ke=st.id,q=Ze.id}let te=e.getRenderTarget(),ve=e.state.buffers.depth.getReversed(),Ne=D.isInstancedMesh===!0,fe=D.isBatchedMesh===!0,Be=!!v.map,Tt=!!v.matcap,Ge=!!V,qe=!!v.aoMap,at=!!v.lightMap,ze=!!v.bumpMap&&v.wireframe===!1,ht=!!v.normalMap,Ct=!!v.displacementMap,zt=!!v.emissiveMap,gt=!!v.metalnessMap,xt=!!v.roughnessMap,O=v.anisotropy>0,Nt=v.clearcoat>0,Je=v.dispersion>0,C=v.retroreflectivity>0,b=v.iridescence>0,G=v.sheen>0,W=v.transmission>0,Y=O&&!!v.anisotropyMap,re=Nt&&!!v.clearcoatMap,oe=Nt&&!!v.clearcoatNormalMap,Z=Nt&&!!v.clearcoatRoughnessMap,ee=b&&!!v.iridescenceMap,ie=b&&!!v.iridescenceThicknessMap,Te=G&&!!v.sheenColorMap,ue=G&&!!v.sheenRoughnessMap,ae=!!v.specularMap,we=!!v.specularColorMap,Re=!!v.specularIntensityMap,Ie=W&&!!v.transmissionMap,F=W&&!!v.thicknessMap,se=!!v.gradientMap,j=!!v.alphaMap,le=v.alphaTest>0,pe=!!v.alphaHash,ne=!!v.extensions,Ae=pn;v.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Ae=e.toneMapping);let Me={shaderID:K,shaderType:v.type,shaderName:v.name,vertexShader:De,fragmentShader:$e,defines:v.defines,customVertexShaderID:Ke,customFragmentShaderID:q,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:fe,batchingColor:fe&&D._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&D.instanceColor!==null,instancingMorph:Ne&&D.morphTexture!==null,outputColorSpace:te===null?e.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Be,matcap:Tt,envMap:Ge,envMapMode:Ge&&V.mapping,envMapCubeUVHeight:X,aoMap:qe,lightMap:at,bumpMap:ze,normalMap:ht,displacementMap:Ct,emissiveMap:zt,normalMapObjectSpace:ht&&v.normalMapType===uu,normalMapTangentSpace:ht&&v.normalMapType===Ds,packedNormalMap:ht&&v.normalMapType===Ds&&Ax(v.normalMap.format),metalnessMap:gt,roughnessMap:xt,anisotropy:O,anisotropyMap:Y,clearcoat:Nt,clearcoatMap:re,clearcoatNormalMap:oe,clearcoatRoughnessMap:Z,dispersion:Je,retroreflection:C,iridescence:b,iridescenceMap:ee,iridescenceThicknessMap:ie,sheen:G,sheenColorMap:Te,sheenRoughnessMap:ue,specularMap:ae,specularColorMap:we,specularIntensityMap:Re,transmission:W,transmissionMap:Ie,thicknessMap:F,gradientMap:se,opaque:v.transparent===!1&&v.blending===To&&v.alphaToCoverage===!1,alphaMap:j,alphaTest:le,alphaHash:pe,combine:v.combine,mapUv:Be&&g(v.map.channel),aoMapUv:qe&&g(v.aoMap.channel),lightMapUv:at&&g(v.lightMap.channel),bumpMapUv:ze&&g(v.bumpMap.channel),normalMapUv:ht&&g(v.normalMap.channel),displacementMapUv:Ct&&g(v.displacementMap.channel),emissiveMapUv:zt&&g(v.emissiveMap.channel),metalnessMapUv:gt&&g(v.metalnessMap.channel),roughnessMapUv:xt&&g(v.roughnessMap.channel),anisotropyMapUv:Y&&g(v.anisotropyMap.channel),clearcoatMapUv:re&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:oe&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&g(v.clearcoatRoughnessMap.channel),iridescenceMapUv:ee&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:ue&&g(v.sheenRoughnessMap.channel),specularMapUv:ae&&g(v.specularMap.channel),specularColorMapUv:we&&g(v.specularColorMap.channel),specularIntensityMapUv:Re&&g(v.specularIntensityMap.channel),transmissionMapUv:Ie&&g(v.transmissionMap.channel),thicknessMapUv:F&&g(v.thicknessMap.channel),alphaMapUv:j&&g(v.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(ht||O),vertexNormals:!!H.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!H.attributes.uv&&(Be||j),fog:!!L,useFog:v.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||H.attributes.normal===void 0&&ht===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ve,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:xe,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:N.length,numClippingPlanes:i.numPlanes,numClipIntersection:i.numIntersection,dithering:v.dithering,shadowMapEnabled:e.shadowMap.enabled&&y.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ae,decodeVideoTexture:Be&&v.map.isVideoTexture===!0&&pt.getTransfer(v.map.colorSpace)===it,decodeVideoTextureEmissive:zt&&v.emissiveMap.isVideoTexture===!0&&pt.getTransfer(v.emissiveMap.colorSpace)===it,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===qt,flipSided:v.side===Wt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ne&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&v.extensions.multiDraw===!0||fe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Me.vertexUv1s=l.has(1),Me.vertexUv2s=l.has(2),Me.vertexUv3s=l.has(3),l.clear(),Me}function p(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let y in v.defines)w.push(y),w.push(v.defines[y]);return v.isRawShaderMaterial===!1&&(m(w,v),x(w,v),w.push(e.outputColorSpace)),w.push(v.customProgramCacheKey),w.join()}function m(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapCubeUVHeight),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.morphAttributeCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbes),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function x(v,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function E(v){let w=h[v.type],y;if(w){let P=sn[w];y=Iu.clone(P.uniforms)}else y=v.uniforms;return y}function _(v,w){let y=f.get(w);return y!==void 0?++y.usedTimes:(y=new Tx(e,w,v,o),c.push(y),f.set(w,y)),y}function M(v){if(--v.usedTimes===0){let w=c.indexOf(v);c[w]=c[c.length-1],c.pop(),f.delete(v.cacheKey),v.destroy()}}function T(v){s.remove(v)}function A(){s.dispose()}return{getParameters:S,getProgramCacheKey:p,getUniforms:E,acquireProgram:_,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:A}}function yx(){let e=new WeakMap;function n(a){return e.has(a)}function t(a){let s=e.get(a);return s===void 0&&(s={},e.set(a,s)),s}function r(a){e.delete(a)}function o(a,s,l){e.get(a)[s]=l}function i(){e=new WeakMap}return{has:n,get:t,remove:r,update:o,dispose:i}}function Cx(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function ud(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function dd(){let e=[],n=0,t=[],r=[],o=[];function i(){n=0,t.length=0,r.length=0,o.length=0}function a(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function s(d,h,g,S,p,m){let x=e[n];return x===void 0?(x={id:d.id,object:d,geometry:h,material:g,materialVariant:a(d),groupOrder:S,renderOrder:d.renderOrder,z:p,group:m},e[n]=x):(x.id=d.id,x.object=d,x.geometry=h,x.material=g,x.materialVariant=a(d),x.groupOrder=S,x.renderOrder=d.renderOrder,x.z=p,x.group=m),n++,x}function l(d,h,g,S,p,m,x){x.reversedDepth===!0&&(p=-p);let E=s(d,h,g,S,p,m);g.transmission>0?r.push(E):g.transparent===!0?o.push(E):t.push(E)}function c(d,h,g,S,p,m){let x=s(d,h,g,S,p,m);g.transmission>0?r.unshift(x):g.transparent===!0?o.unshift(x):t.unshift(x)}function f(d,h){t.length>1&&t.sort(d||Cx),r.length>1&&r.sort(h||ud),o.length>1&&o.sort(h||ud)}function u(){for(let d=n,h=e.length;d<h;d++){let g=e[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:r,transparent:o,init:i,push:l,unshift:c,finish:u,sort:f}}function Px(){let e=new WeakMap;function n(r,o){let i=e.get(r),a;return i===void 0?(a=new dd,e.set(r,[a])):o>=i.length?(a=new dd,i.push(a)):a=i[o],a}function t(){e=new WeakMap}return{get:n,dispose:t}}function Lx(){let e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={direction:new J,color:new ye};break;case"SpotLight":t={position:new J,direction:new J,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":t={color:new ye,position:new J,halfWidth:new J,halfHeight:new J};break}return e[n.id]=t,t}}}function Dx(){let e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}var Ix=0;function Ux(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function Nx(e){let n=new Lx,t=Dx(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)r.probe.push(new J);let o=new J,i=new Jt,a=new Jt;function s(c){let f=0,u=0,d=0;for(let D=0;D<9;D++)r.probe[D].set(0,0,0);let h=0,g=0,S=0,p=0,m=0,x=0,E=0,_=0,M=0,T=0,A=0,v=0,w=0,y=0;c.sort(Ux);for(let D=0,N=c.length;D<N;D++){let L=c[D],H=L.color,B=L.intensity,I=L.distance,V=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===mr?V=L.shadow.map.texture:V=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)f+=H.r*B,u+=H.g*B,d+=H.b*B;else if(L.isLightProbe){for(let X=0;X<9;X++)r.probe[X].addScaledVector(L.sh.coefficients[X],B);y++}else if(L.isSunLight){let X=n.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let K=L.shadow,Q=t.get(L);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),r.sunShadow[g]=Q,r.sunShadowMap[g]=V;let ge=K.getViewportCount();for(let xe=0;xe<ge;xe++)r.sunShadowMatrix[S+xe]=K.getMatrix(xe),r.sunShadowCascade[S+xe]=K._cascadeData[xe];S+=ge,g++}r.sun[h]=X,h++}else if(L.isDirectionalLight){let X=n.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let K=L.shadow,Q=t.get(L);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize=K.mapSize,r.directionalShadow[p]=Q,r.directionalShadowMap[p]=V,r.directionalShadowMatrix[p]=L.shadow.matrix,M++}r.directional[p]=X,p++}else if(L.isSpotLight){let X=n.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(H).multiplyScalar(B),X.distance=I,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,r.spot[x]=X;let K=L.shadow;if(L.map&&(r.spotLightMap[v]=L.map,v++,K.updateMatrices(L),L.castShadow&&w++),r.spotLightMatrix[x]=K.matrix,L.castShadow){let Q=t.get(L);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize=K.mapSize,r.spotShadow[x]=Q,r.spotShadowMap[x]=V,A++}x++}else if(L.isRectAreaLight){let X=n.get(L);X.color.copy(H).multiplyScalar(B),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),r.rectArea[E]=X,E++}else if(L.isPointLight){let X=n.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),X.distance=L.distance,X.decay=L.decay,L.castShadow){let K=L.shadow,Q=t.get(L);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize=K.mapSize,Q.shadowCameraNear=K.camera.near,Q.shadowCameraFar=K.camera.far,r.pointShadow[m]=Q,r.pointShadowMap[m]=V,r.pointShadowMatrix[m]=L.shadow.matrix,T++}r.point[m]=X,m++}else if(L.isHemisphereLight){let X=n.get(L);X.skyColor.copy(L.color).multiplyScalar(B),X.groundColor.copy(L.groundColor).multiplyScalar(B),r.hemi[_]=X,_++}}E>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ce.LTC_FLOAT_1,r.rectAreaLTC2=ce.LTC_FLOAT_2):(r.rectAreaLTC1=ce.LTC_HALF_1,r.rectAreaLTC2=ce.LTC_HALF_2)),r.ambient[0]=f,r.ambient[1]=u,r.ambient[2]=d;let P=r.hash;(P.sunLength!==h||P.directionalLength!==p||P.pointLength!==m||P.spotLength!==x||P.rectAreaLength!==E||P.hemiLength!==_||P.numSunShadows!==g||P.numDirectionalShadows!==M||P.numPointShadows!==T||P.numSpotShadows!==A||P.numSpotMaps!==v||P.numLightProbes!==y)&&(r.sun.length=h,r.directional.length=p,r.spot.length=x,r.rectArea.length=E,r.point.length=m,r.hemi.length=_,r.sunShadow.length=g,r.sunShadowMap.length=g,r.sunShadowMatrix.length=S,r.sunShadowCascade.length=S,r.directionalShadow.length=M,r.directionalShadowMap.length=M,r.directionalShadowMatrix.length=M,r.pointShadow.length=T,r.pointShadowMap.length=T,r.pointShadowMatrix.length=T,r.spotShadow.length=A,r.spotShadowMap.length=A,r.spotLightMatrix.length=A+v-w,r.spotLightMap.length=v,r.numSpotLightShadowsWithMaps=w,r.numLightProbes=y,P.sunLength=h,P.directionalLength=p,P.pointLength=m,P.spotLength=x,P.rectAreaLength=E,P.hemiLength=_,P.numSunShadows=g,P.numDirectionalShadows=M,P.numPointShadows=T,P.numSpotShadows=A,P.numSpotMaps=v,P.numLightProbes=y,r.version=Ix++)}function l(c,f){let u=0,d=0,h=0,g=0,S=0,p=0,m=f.matrixWorldInverse;for(let x=0,E=c.length;x<E;x++){let _=c[x];if(_.isSunLight){let M=r.sun[u];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(m),u++}else if(_.isDirectionalLight){let M=r.directional[d];M.direction.setFromMatrixPosition(_.matrixWorld),o.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(o),M.direction.transformDirection(m),d++}else if(_.isSpotLight){let M=r.spot[g];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(_.matrixWorld),o.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(o),M.direction.transformDirection(m),g++}else if(_.isRectAreaLight){let M=r.rectArea[S];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),a.identity(),i.copy(_.matrixWorld),i.premultiply(m),a.extractRotation(i),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),S++}else if(_.isPointLight){let M=r.point[h];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),h++}else if(_.isHemisphereLight){let M=r.hemi[p];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(m),p++}}}return{setup:s,setupView:l,state:r}}function hd(e){let n=new Nx(e),t=[],r=[],o=[];function i(d){u.camera=d,t.length=0,r.length=0,o.length=0}function a(d){t.push(d)}function s(d){r.push(d)}function l(d){o.push(d)}function c(){n.setup(t)}function f(d){n.setupView(t,d)}let u={lightsArray:t,shadowsArray:r,lightProbeGridArray:o,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:i,state:u,setupLights:c,setupLightsView:f,pushLight:a,pushShadow:s,pushLightProbeGrid:l}}function Fx(e){let n=new WeakMap;function t(o,i=0){let a=n.get(o),s;return a===void 0?(s=new hd(e),n.set(o,[s])):i>=a.length?(s=new hd(e),a.push(s)):s=a[i],s}function r(){n=new WeakMap}return{get:t,dispose:r}}var Ox=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Bx=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],Gx=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],pd=new Jt,Io=new J,il=new J;function kx(e,n,t){let r=new zs,o=new et,i=new et,a=new Dt,s=new Pi,l=new Nu,c={},f=t.maxTextureSize,u={[zr]:Wt,[Wt]:zr,[qt]:qt},d=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:Ox,fragmentShader:Hx}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let g=new Mt;g.setAttribute("position",new Ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Pt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bo;let m=this.type;this.render=function(T,A,v){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===Af&&(Qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=bo);let w=e.getRenderTarget(),y=e.getActiveCubeFace(),P=e.getActiveMipmapLevel(),D=e.state;D.setBlending(wn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let N=m!==this.type;N&&A.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(H=>H.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,H=T.length;L<H;L++){let B=T[L],I=B.shadow;if(I===void 0){Qe("WebGLShadowMap:",B,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;o.copy(I.mapSize);let V=I.getFrameExtents();o.multiply(V),i.copy(I.mapSize),(o.x>f||o.y>f)&&(o.x>f&&(i.x=Math.floor(f/V.x),o.x=i.x*V.x,I.mapSize.x=i.x),o.y>f&&(i.y=Math.floor(f/V.y),o.y=i.y*V.y,I.mapSize.y=i.y));let X=e.state.buffers.depth.getReversed();if(I.camera._reversedDepth=X,I.map===null||N===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===kr){if(B.isPointLight){Qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new on(o.x,o.y,{format:mr,type:An,minFilter:Et,magFilter:Et,generateMipmaps:!1}),I.map.texture.name=B.name+".shadowMap",I.map.depthTexture=new Co(o.x,o.y,Fn),I.map.depthTexture.name=B.name+".shadowMapDepth",I.map.depthTexture.format=hr,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=Kn,I.map.depthTexture.magFilter=Kn}else B.isPointLight?(I.map=new Ni(o.x),I.map.depthTexture=new Du(o.x,Yn)):(I.map=new on(o.x,o.y),I.map.depthTexture=new Co(o.x,o.y,Yn)),I.map.depthTexture.name=B.name+".shadowMap",I.map.depthTexture.format=hr,this.type===bo?(I.map.depthTexture.compareFunction=X?Ti:bi,I.map.depthTexture.minFilter=Et,I.map.depthTexture.magFilter=Et):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=Kn,I.map.depthTexture.magFilter=Kn);I.camera.updateProjectionMatrix()}I.map.isWebGLCubeRenderTarget!==!0&&(I.map.width!==o.x||I.map.height!==o.y)&&I.map.setSize(o.x,o.y);let K=I.map.isWebGLCubeRenderTarget?6:I.getViewportCount();B.isPointLight!==!0&&I.updateMatrices(B,v);for(let Q=0;Q<K;Q++){let ge=I.getCamera(Q);if(B.isPointLight){let xe=I.camera,De=I.matrix,$e=B.distance||xe.far;$e!==xe.far&&(xe.far=$e,xe.updateProjectionMatrix()),Io.setFromMatrixPosition(B.matrixWorld),xe.position.copy(Io),il.copy(xe.position),il.add(Bx[Q]),xe.up.copy(Gx[Q]),xe.lookAt(il),xe.updateMatrixWorld(),De.makeTranslation(-Io.x,-Io.y,-Io.z),pd.multiplyMatrices(xe.projectionMatrix,xe.matrixWorldInverse),I._frustum.setFromProjectionMatrix(pd,xe.coordinateSystem,xe.reversedDepth)}if(I.map.isWebGLCubeRenderTarget)e.setRenderTarget(I.map,Q),e.clear();else{Q===0&&(e.setRenderTarget(I.map),e.clear());let xe=I.getViewport(Q);a.set(i.x*xe.x,i.y*xe.y,i.x*xe.z,i.y*xe.w),D.viewport(a)}r=I.getFrustum(Q),_(A,v,ge,B,this.type)}I.isPointLightShadow!==!0&&this.type===kr&&x(I,v),I.needsUpdate=!1}m=this.type,p.needsUpdate=!1,e.setRenderTarget(w,y,P)};function x(T,A){let v=n.update(S);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,h.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),T.mapPass===null?T.mapPass=new on(o.x,o.y,{format:mr,type:An}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,e.setRenderTarget(T.mapPass),e.clear(),e.renderBufferDirect(A,null,v,d,S,null),h.uniforms.shadow_pass.value=T.mapPass.texture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,e.setRenderTarget(T.map),e.clear(),e.renderBufferDirect(A,null,v,h,S,null)}function E(T,A,v,w){let y=null,P=v.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)y=P;else if(y=v.isPointLight===!0?l:s,e.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let D=y.uuid,N=A.uuid,L=c[D];L===void 0&&(L={},c[D]=L);let H=L[N];H===void 0&&(H=y.clone(),L[N]=H,A.addEventListener("dispose",M)),y=H}if(y.visible=A.visible,y.wireframe=A.wireframe,w===kr?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:u[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,v.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let D=e.properties.get(y);D.light=v}return y}function _(T,A,v,w,y){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===kr)&&(!T.frustumCulled||T.intersectsFrustum(r))){T.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,T.matrixWorld);let N=n.update(T),L=T.material;if(Array.isArray(L)){let H=N.groups;for(let B=0,I=H.length;B<I;B++){let V=H[B],X=L[V.materialIndex];if(X&&X.visible){let K=E(T,X,w,y);T.onBeforeShadow(e,T,A,v,N,K,V),e.renderBufferDirect(v,null,N,K,T,V),T.onAfterShadow(e,T,A,v,N,K,V)}}}else if(L.visible){let H=E(T,L,w,y);T.onBeforeShadow(e,T,A,v,N,H,null),e.renderBufferDirect(v,null,N,H,T,null),T.onAfterShadow(e,T,A,v,N,H,null)}}let D=T.children;for(let N=0,L=D.length;N<L;N++)_(D[N],A,v,w,y)}function M(T){T.target.removeEventListener("dispose",M);for(let v in c){let w=c[v],y=T.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}function zx(e,n){function t(){let F=!1,se=new Dt,j=null,le=new Dt(0,0,0,0);return{setMask:function(pe){j!==pe&&!F&&(e.colorMask(pe,pe,pe,pe),j=pe)},setLocked:function(pe){F=pe},setClear:function(pe,ne,Ae,Me,st){st===!0&&(pe*=Me,ne*=Me,Ae*=Me),se.set(pe,ne,Ae,Me),le.equals(se)===!1&&(e.clearColor(pe,ne,Ae,Me),le.copy(se))},reset:function(){F=!1,j=null,le.set(-1,0,0,0)}}}function r(){let F=!1,se=!1,j=null,le=null,pe=null;return{setReversed:function(ne){if(se!==ne){let Ae=n.get("EXT_clip_control");ne?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),se=ne;let Me=pe;pe=null,this.setClear(Me)}},getReversed:function(){return se},setTest:function(ne){ne?te(e.DEPTH_TEST):ve(e.DEPTH_TEST)},setMask:function(ne){j!==ne&&!F&&(e.depthMask(ne),j=ne)},setFunc:function(ne){if(se&&(ne=Mu[ne]),le!==ne){switch(ne){case Kf:e.depthFunc(e.NEVER);break;case Yf:e.depthFunc(e.ALWAYS);break;case qf:e.depthFunc(e.LESS);break;case za:e.depthFunc(e.LEQUAL);break;case Zf:e.depthFunc(e.EQUAL);break;case jf:e.depthFunc(e.GEQUAL);break;case Qf:e.depthFunc(e.GREATER);break;case Jf:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}le=ne}},setLocked:function(ne){F=ne},setClear:function(ne){pe!==ne&&(pe=ne,se&&(ne=1-ne),e.clearDepth(ne))},reset:function(){F=!1,j=null,le=null,pe=null,se=!1}}}function o(){let F=!1,se=null,j=null,le=null,pe=null,ne=null,Ae=null,Me=null,st=null;return{setTest:function(Ze){F||(Ze?te(e.STENCIL_TEST):ve(e.STENCIL_TEST))},setMask:function(Ze){se!==Ze&&!F&&(e.stencilMask(Ze),se=Ze)},setFunc:function(Ze,hn,bn){(j!==Ze||le!==hn||pe!==bn)&&(e.stencilFunc(Ze,hn,bn),j=Ze,le=hn,pe=bn)},setOp:function(Ze,hn,bn){(ne!==Ze||Ae!==hn||Me!==bn)&&(e.stencilOp(Ze,hn,bn),ne=Ze,Ae=hn,Me=bn)},setLocked:function(Ze){F=Ze},setClear:function(Ze){st!==Ze&&(e.clearStencil(Ze),st=Ze)},reset:function(){F=!1,se=null,j=null,le=null,pe=null,ne=null,Ae=null,Me=null,st=null}}}let i=new t,a=new r,s=new o,l=new WeakMap,c=new WeakMap,f={},u={},d={},h=new WeakMap,g=[],S=null,p=!1,m=null,x=null,E=null,_=null,M=null,T=null,A=null,v=new ye(0,0,0),w=0,y=!1,P=null,D=null,N=null,L=null,H=null,B=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,V=0,X=e.getParameter(e.VERSION);X.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(X)[1]),I=V>=1):X.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),I=V>=2);let K=null,Q={},ge=e.getParameter(e.SCISSOR_BOX),xe=e.getParameter(e.VIEWPORT),De=new Dt().fromArray(ge),$e=new Dt().fromArray(xe);function Ke(F,se,j,le){let pe=new Uint8Array(4),ne=e.createTexture();e.bindTexture(F,ne),e.texParameteri(F,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(F,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ae=0;Ae<j;Ae++)F===e.TEXTURE_3D||F===e.TEXTURE_2D_ARRAY?e.texImage3D(se,0,e.RGBA,1,1,le,0,e.RGBA,e.UNSIGNED_BYTE,pe):e.texImage2D(se+Ae,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,pe);return ne}let q={};q[e.TEXTURE_2D]=Ke(e.TEXTURE_2D,e.TEXTURE_2D,1),q[e.TEXTURE_CUBE_MAP]=Ke(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[e.TEXTURE_2D_ARRAY]=Ke(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),q[e.TEXTURE_3D]=Ke(e.TEXTURE_3D,e.TEXTURE_3D,1,1),i.setClear(0,0,0,1),a.setClear(1),s.setClear(0),te(e.DEPTH_TEST),a.setFunc(za),ze(!1),ht(Ha),te(e.CULL_FACE),qe(wn);function te(F){f[F]!==!0&&(e.enable(F),f[F]=!0)}function ve(F){f[F]!==!1&&(e.disable(F),f[F]=!1)}function Ne(F,se){return d[F]!==se?(e.bindFramebuffer(F,se),d[F]=se,F===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=se),F===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=se),!0):!1}function fe(F,se){let j=g,le=!1;if(F){j=h.get(se),j===void 0&&(j=[],h.set(se,j));let pe=F.textures;if(j.length!==pe.length||j[0]!==e.COLOR_ATTACHMENT0){for(let ne=0,Ae=pe.length;ne<Ae;ne++)j[ne]=e.COLOR_ATTACHMENT0+ne;j.length=pe.length,le=!0}}else j[0]!==e.BACK&&(j[0]=e.BACK,le=!0);le&&e.drawBuffers(j)}function Be(F){return S!==F?(e.useProgram(F),S=F,!0):!1}let Tt={[Vr]:e.FUNC_ADD,[yf]:e.FUNC_SUBTRACT,[Cf]:e.FUNC_REVERSE_SUBTRACT};Tt[Pf]=e.MIN,Tt[Lf]=e.MAX;let Ge={[Df]:e.ZERO,[If]:e.ONE,[Uf]:e.SRC_COLOR,[Ff]:e.SRC_ALPHA,[zf]:e.SRC_ALPHA_SATURATE,[Gf]:e.DST_COLOR,[Hf]:e.DST_ALPHA,[Nf]:e.ONE_MINUS_SRC_COLOR,[Of]:e.ONE_MINUS_SRC_ALPHA,[kf]:e.ONE_MINUS_DST_COLOR,[Bf]:e.ONE_MINUS_DST_ALPHA,[Vf]:e.CONSTANT_COLOR,[Wf]:e.ONE_MINUS_CONSTANT_COLOR,[Xf]:e.CONSTANT_ALPHA,[$f]:e.ONE_MINUS_CONSTANT_ALPHA};function qe(F,se,j,le,pe,ne,Ae,Me,st,Ze){if(F===wn){p===!0&&(ve(e.BLEND),p=!1);return}if(p===!1&&(te(e.BLEND),p=!0),F!==Rf){if(F!==m||Ze!==y){if((x!==Vr||M!==Vr)&&(e.blendEquation(e.FUNC_ADD),x=Vr,M=Vr),Ze)switch(F){case To:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ba:e.blendFunc(e.ONE,e.ONE);break;case Ga:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case ka:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ct("WebGLState: Invalid blending: ",F);break}else switch(F){case To:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ba:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Ga:ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ka:ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ct("WebGLState: Invalid blending: ",F);break}E=null,_=null,T=null,A=null,v.set(0,0,0),w=0,m=F,y=Ze}return}pe=pe||se,ne=ne||j,Ae=Ae||le,(se!==x||pe!==M)&&(e.blendEquationSeparate(Tt[se],Tt[pe]),x=se,M=pe),(j!==E||le!==_||ne!==T||Ae!==A)&&(e.blendFuncSeparate(Ge[j],Ge[le],Ge[ne],Ge[Ae]),E=j,_=le,T=ne,A=Ae),(Me.equals(v)===!1||st!==w)&&(e.blendColor(Me.r,Me.g,Me.b,st),v.copy(Me),w=st),m=F,y=!1}function at(F,se){F.side===qt?ve(e.CULL_FACE):te(e.CULL_FACE);let j=F.side===Wt;se&&(j=!j),ze(j),F.blending===To&&F.transparent===!1?qe(wn):qe(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),i.setMask(F.colorWrite);let le=F.stencilWrite;s.setTest(le),le&&(s.setMask(F.stencilWriteMask),s.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),s.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),zt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?te(e.SAMPLE_ALPHA_TO_COVERAGE):ve(e.SAMPLE_ALPHA_TO_COVERAGE)}function ze(F){P!==F&&(F?e.frontFace(e.CW):e.frontFace(e.CCW),P=F)}function ht(F){F!==Tf?(te(e.CULL_FACE),F!==D&&(F===Ha?e.cullFace(e.BACK):F===wf?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):ve(e.CULL_FACE),D=F}function Ct(F){F!==N&&(I&&e.lineWidth(F),N=F)}function zt(F,se,j){F?(te(e.POLYGON_OFFSET_FILL),(L!==se||H!==j)&&(L=se,H=j,a.getReversed()&&(se=-se),e.polygonOffset(se,j))):ve(e.POLYGON_OFFSET_FILL)}function gt(F){F?te(e.SCISSOR_TEST):ve(e.SCISSOR_TEST)}function xt(F){F===void 0&&(F=e.TEXTURE0+B-1),K!==F&&(e.activeTexture(F),K=F)}function O(F,se,j){j===void 0&&(K===null?j=e.TEXTURE0+B-1:j=K);let le=Q[j];le===void 0&&(le={type:void 0,texture:void 0},Q[j]=le),(le.type!==F||le.texture!==se)&&(K!==j&&(e.activeTexture(j),K=j),e.bindTexture(F,se||q[F]),le.type=F,le.texture=se)}function Nt(){let F=Q[K];F!==void 0&&F.type!==void 0&&(e.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Je(){try{e.compressedTexImage2D(...arguments)}catch(F){ct("WebGLState:",F)}}function C(){try{e.compressedTexImage3D(...arguments)}catch(F){ct("WebGLState:",F)}}function b(){try{e.texSubImage2D(...arguments)}catch(F){ct("WebGLState:",F)}}function G(){try{e.texSubImage3D(...arguments)}catch(F){ct("WebGLState:",F)}}function W(){try{e.compressedTexSubImage2D(...arguments)}catch(F){ct("WebGLState:",F)}}function Y(){try{e.compressedTexSubImage3D(...arguments)}catch(F){ct("WebGLState:",F)}}function re(){try{e.texStorage2D(...arguments)}catch(F){ct("WebGLState:",F)}}function oe(){try{e.texStorage3D(...arguments)}catch(F){ct("WebGLState:",F)}}function Z(){try{e.texImage2D(...arguments)}catch(F){ct("WebGLState:",F)}}function ee(){try{e.texImage3D(...arguments)}catch(F){ct("WebGLState:",F)}}function ie(F){return u[F]!==void 0?u[F]:e.getParameter(F)}function Te(F,se){u[F]!==se&&(e.pixelStorei(F,se),u[F]=se)}function ue(F){De.equals(F)===!1&&(e.scissor(F.x,F.y,F.z,F.w),De.copy(F))}function ae(F){$e.equals(F)===!1&&(e.viewport(F.x,F.y,F.z,F.w),$e.copy(F))}function we(F,se){let j=c.get(se);j===void 0&&(j=new WeakMap,c.set(se,j));let le=j.get(F);le===void 0&&(le=e.getUniformBlockIndex(se,F.name),j.set(F,le))}function Re(F,se){let le=c.get(se).get(F);l.get(se)!==le&&(e.uniformBlockBinding(se,le,F.__bindingPointIndex),l.set(se,le))}function Ie(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),f={},u={},K=null,Q={},d={},h=new WeakMap,g=[],S=null,p=!1,m=null,x=null,E=null,_=null,M=null,T=null,A=null,v=new ye(0,0,0),w=0,y=!1,P=null,D=null,N=null,L=null,H=null,De.set(0,0,e.canvas.width,e.canvas.height),$e.set(0,0,e.canvas.width,e.canvas.height),i.reset(),a.reset(),s.reset()}return{buffers:{color:i,depth:a,stencil:s},enable:te,disable:ve,bindFramebuffer:Ne,drawBuffers:fe,useProgram:Be,setBlending:qe,setMaterial:at,setFlipSided:ze,setCullFace:ht,setLineWidth:Ct,setPolygonOffset:zt,setScissorTest:gt,activeTexture:xt,bindTexture:O,unbindTexture:Nt,compressedTexImage2D:Je,compressedTexImage3D:C,texImage2D:Z,texImage3D:ee,pixelStorei:Te,getParameter:ie,updateUBOMapping:we,uniformBlockBinding:Re,texStorage2D:re,texStorage3D:oe,texSubImage2D:b,texSubImage3D:G,compressedTexSubImage2D:W,compressedTexSubImage3D:Y,scissor:ue,viewport:ae,reset:Ie}}function Vx(e,n,t,r,o,i,a){let s=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new et,f=new WeakMap,u=new Set,d,h=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(C,b){return g?new OffscreenCanvas(C,b):vu("canvas")}function p(C,b,G){let W=1,Y=Je(C);if((Y.width>G||Y.height>G)&&(W=G/Math.max(Y.width,Y.height)),W<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let re=Math.floor(W*Y.width),oe=Math.floor(W*Y.height);d===void 0&&(d=S(re,oe));let Z=b?S(re,oe):d;return Z.width=re,Z.height=oe,Z.getContext("2d").drawImage(C,0,0,re,oe),Qe("WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+re+"x"+oe+")."),Z}else return"data"in C&&Qe("WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),C;return C}function m(C){return C.generateMipmaps}function x(C){e.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?e.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function _(C,b,G,W,Y,re=!1){if(C!==null){if(e[C]!==void 0)return e[C];Qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let oe;W&&(oe=n.get("EXT_texture_norm16"),oe||Qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=b;if(b===e.RED&&(G===e.FLOAT&&(Z=e.R32F),G===e.HALF_FLOAT&&(Z=e.R16F),G===e.UNSIGNED_BYTE&&(Z=e.R8),G===e.UNSIGNED_SHORT&&oe&&(Z=oe.R16_EXT),G===e.SHORT&&oe&&(Z=oe.R16_SNORM_EXT)),b===e.RED_INTEGER&&(G===e.UNSIGNED_BYTE&&(Z=e.R8UI),G===e.UNSIGNED_SHORT&&(Z=e.R16UI),G===e.UNSIGNED_INT&&(Z=e.R32UI),G===e.BYTE&&(Z=e.R8I),G===e.SHORT&&(Z=e.R16I),G===e.INT&&(Z=e.R32I)),b===e.RG&&(G===e.FLOAT&&(Z=e.RG32F),G===e.HALF_FLOAT&&(Z=e.RG16F),G===e.UNSIGNED_BYTE&&(Z=e.RG8),G===e.UNSIGNED_SHORT&&oe&&(Z=oe.RG16_EXT),G===e.SHORT&&oe&&(Z=oe.RG16_SNORM_EXT)),b===e.RG_INTEGER&&(G===e.UNSIGNED_BYTE&&(Z=e.RG8UI),G===e.UNSIGNED_SHORT&&(Z=e.RG16UI),G===e.UNSIGNED_INT&&(Z=e.RG32UI),G===e.BYTE&&(Z=e.RG8I),G===e.SHORT&&(Z=e.RG16I),G===e.INT&&(Z=e.RG32I)),b===e.RGB_INTEGER&&(G===e.UNSIGNED_BYTE&&(Z=e.RGB8UI),G===e.UNSIGNED_SHORT&&(Z=e.RGB16UI),G===e.UNSIGNED_INT&&(Z=e.RGB32UI),G===e.BYTE&&(Z=e.RGB8I),G===e.SHORT&&(Z=e.RGB16I),G===e.INT&&(Z=e.RGB32I)),b===e.RGBA_INTEGER&&(G===e.UNSIGNED_BYTE&&(Z=e.RGBA8UI),G===e.UNSIGNED_SHORT&&(Z=e.RGBA16UI),G===e.UNSIGNED_INT&&(Z=e.RGBA32UI),G===e.BYTE&&(Z=e.RGBA8I),G===e.SHORT&&(Z=e.RGBA16I),G===e.INT&&(Z=e.RGBA32I)),b===e.RGB&&(G===e.UNSIGNED_SHORT&&oe&&(Z=oe.RGB16_EXT),G===e.SHORT&&oe&&(Z=oe.RGB16_SNORM_EXT),G===e.UNSIGNED_INT_5_9_9_9_REV&&(Z=e.RGB9_E5),G===e.UNSIGNED_INT_10F_11F_11F_REV&&(Z=e.R11F_G11F_B10F)),b===e.RGBA){let ee=re?Us:pt.getTransfer(Y);G===e.FLOAT&&(Z=e.RGBA32F),G===e.HALF_FLOAT&&(Z=e.RGBA16F),G===e.UNSIGNED_BYTE&&(Z=ee===it?e.SRGB8_ALPHA8:e.RGBA8),G===e.UNSIGNED_SHORT&&oe&&(Z=oe.RGBA16_EXT),G===e.SHORT&&oe&&(Z=oe.RGBA16_SNORM_EXT),G===e.UNSIGNED_SHORT_4_4_4_4&&(Z=e.RGBA4),G===e.UNSIGNED_SHORT_5_5_5_1&&(Z=e.RGB5_A1)}return(Z===e.R16F||Z===e.R32F||Z===e.RG16F||Z===e.RG32F||Z===e.RGBA16F||Z===e.RGBA32F)&&n.get("EXT_color_buffer_float"),Z}function M(C,b){let G;return C?b===null||b===Yn||b===Xr?G=e.DEPTH24_STENCIL8:b===Fn?G=e.DEPTH32F_STENCIL8:b===Ro&&(G=e.DEPTH24_STENCIL8,Qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Yn||b===Xr?G=e.DEPTH_COMPONENT24:b===Fn?G=e.DEPTH_COMPONENT32F:b===Ro&&(G=e.DEPTH_COMPONENT16),G}function T(C,b){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Kn&&C.minFilter!==Et?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function A(C){let b=C.target;b.removeEventListener("dispose",A),w(b),b.isVideoTexture&&f.delete(b),b.isHTMLTexture&&u.delete(b)}function v(C){let b=C.target;b.removeEventListener("dispose",v),P(b)}function w(C){let b=r.get(C);if(b.__webglInit===void 0)return;let G=C.source,W=h.get(G);if(W){let Y=W[b.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&y(C),Object.keys(W).length===0&&h.delete(G)}r.remove(C)}function y(C){let b=r.get(C);e.deleteTexture(b.__webglTexture);let G=C.source,W=h.get(G);delete W[b.__cacheKey],a.memory.textures--}function P(C){let b=r.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),r.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(b.__webglFramebuffer[W]))for(let Y=0;Y<b.__webglFramebuffer[W].length;Y++)e.deleteFramebuffer(b.__webglFramebuffer[W][Y]);else e.deleteFramebuffer(b.__webglFramebuffer[W]);b.__webglDepthbuffer&&e.deleteRenderbuffer(b.__webglDepthbuffer[W])}else{if(Array.isArray(b.__webglFramebuffer))for(let W=0;W<b.__webglFramebuffer.length;W++)e.deleteFramebuffer(b.__webglFramebuffer[W]);else e.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&e.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&e.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let W=0;W<b.__webglColorRenderbuffer.length;W++)b.__webglColorRenderbuffer[W]&&e.deleteRenderbuffer(b.__webglColorRenderbuffer[W]);b.__webglDepthRenderbuffer&&e.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let G=C.textures;for(let W=0,Y=G.length;W<Y;W++){let re=r.get(G[W]);re.__webglTexture&&(e.deleteTexture(re.__webglTexture),a.memory.textures--),r.remove(G[W])}r.remove(C)}let D=0;function N(){D=0}function L(){return D}function H(C){D=C}function B(){let C=D;return C>=o.maxTextures&&Qe("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+o.maxTextures),D+=1,C}function I(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function V(C,b){let G=r.get(C);if(C.isVideoTexture&&O(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){let W=C.image;if(W===null)Qe("WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)Qe("WebGLRenderer: Texture marked for update but image is incomplete");else{ve(G,C,b);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,G.__webglTexture,e.TEXTURE0+b)}function X(C,b){let G=r.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){ve(G,C,b);return}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,G.__webglTexture,e.TEXTURE0+b)}function K(C,b){let G=r.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){ve(G,C,b);return}t.bindTexture(e.TEXTURE_3D,G.__webglTexture,e.TEXTURE0+b)}function Q(C,b){let G=r.get(C);if(C.isCubeDepthTexture!==!0&&C.version>0&&G.__version!==C.version){Ne(G,C,b);return}t.bindTexture(e.TEXTURE_CUBE_MAP,G.__webglTexture,e.TEXTURE0+b)}let ge={[mn]:e.REPEAT,[pi]:e.CLAMP_TO_EDGE,[ru]:e.MIRRORED_REPEAT},xe={[Kn]:e.NEAREST,[ou]:e.NEAREST_MIPMAP_NEAREST,[Ao]:e.NEAREST_MIPMAP_LINEAR,[Et]:e.LINEAR,[mi]:e.LINEAR_MIPMAP_NEAREST,[Zt]:e.LINEAR_MIPMAP_LINEAR},De={[du]:e.NEVER,[_u]:e.ALWAYS,[hu]:e.LESS,[bi]:e.LEQUAL,[pu]:e.EQUAL,[Ti]:e.GEQUAL,[mu]:e.GREATER,[gu]:e.NOTEQUAL};function $e(C,b){if(b.type===Fn&&n.has("OES_texture_float_linear")===!1&&(b.magFilter===Et||b.magFilter===mi||b.magFilter===Ao||b.magFilter===Zt||b.minFilter===Et||b.minFilter===mi||b.minFilter===Ao||b.minFilter===Zt)&&Qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(C,e.TEXTURE_WRAP_S,ge[b.wrapS]),e.texParameteri(C,e.TEXTURE_WRAP_T,ge[b.wrapT]),(C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY)&&e.texParameteri(C,e.TEXTURE_WRAP_R,ge[b.wrapR]),e.texParameteri(C,e.TEXTURE_MAG_FILTER,xe[b.magFilter]),e.texParameteri(C,e.TEXTURE_MIN_FILTER,xe[b.minFilter]),b.compareFunction&&(e.texParameteri(C,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(C,e.TEXTURE_COMPARE_FUNC,De[b.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Kn||b.minFilter!==Ao&&b.minFilter!==Zt||b.type===Fn&&n.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||r.get(b).__currentAnisotropy){let G=n.get("EXT_texture_filter_anisotropic");e.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,o.getMaxAnisotropy())),r.get(b).__currentAnisotropy=b.anisotropy}}}function Ke(C,b){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",A));let W=b.source,Y=h.get(W);Y===void 0&&(Y={},h.set(W,Y));let re=I(b);if(re!==C.__cacheKey){Y[re]===void 0&&(Y[re]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,G=!0),Y[re].usedTimes++;let oe=Y[C.__cacheKey];oe!==void 0&&(Y[C.__cacheKey].usedTimes--,oe.usedTimes===0&&y(b)),C.__cacheKey=re,C.__webglTexture=Y[re].texture}return G}function q(C,b,G){return Math.floor(Math.floor(C/G)/b)}function te(C,b,G,W){let re=C.updateRanges;if(re.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,b.width,b.height,G,W,b.data);else{re.sort((Te,ue)=>Te.start-ue.start);let oe=0;for(let Te=1;Te<re.length;Te++){let ue=re[oe],ae=re[Te],we=ue.start+ue.count,Re=q(ae.start,b.width,4),Ie=q(ue.start,b.width,4);ae.start<=we+1&&Re===Ie&&q(ae.start+ae.count-1,b.width,4)===Re?ue.count=Math.max(ue.count,ae.start+ae.count-ue.start):(++oe,re[oe]=ae)}re.length=oe+1;let Z=t.getParameter(e.UNPACK_ROW_LENGTH),ee=t.getParameter(e.UNPACK_SKIP_PIXELS),ie=t.getParameter(e.UNPACK_SKIP_ROWS);t.pixelStorei(e.UNPACK_ROW_LENGTH,b.width);for(let Te=0,ue=re.length;Te<ue;Te++){let ae=re[Te],we=Math.floor(ae.start/4),Re=Math.ceil(ae.count/4),Ie=we%b.width,F=Math.floor(we/b.width),se=Re,j=1;t.pixelStorei(e.UNPACK_SKIP_PIXELS,Ie),t.pixelStorei(e.UNPACK_SKIP_ROWS,F),t.texSubImage2D(e.TEXTURE_2D,0,Ie,F,se,j,G,W,b.data)}C.clearUpdateRanges(),t.pixelStorei(e.UNPACK_ROW_LENGTH,Z),t.pixelStorei(e.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(e.UNPACK_SKIP_ROWS,ie)}}function ve(C,b,G){let W=e.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(W=e.TEXTURE_2D_ARRAY),b.isData3DTexture&&(W=e.TEXTURE_3D);let Y=Ke(C,b),re=b.source;t.bindTexture(W,C.__webglTexture,e.TEXTURE0+G);let oe=r.get(re);if(re.version!==oe.__version||Y===!0){if(t.activeTexture(e.TEXTURE0+G),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let j=pt.getPrimaries(pt.workingColorSpace),le=b.colorSpace===gn?null:pt.getPrimaries(b.colorSpace),pe=b.colorSpace===gn||j===le?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe)}t.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment);let ee=p(b.image,!1,o.maxTextureSize);ee=Nt(b,ee);let ie=i.convert(b.format,b.colorSpace),Te=i.convert(b.type),ue=_(b.internalFormat,ie,Te,b.normalized,b.colorSpace,b.isVideoTexture);$e(W,b);let ae,we=b.mipmaps,Re=b.isVideoTexture!==!0,Ie=oe.__version===void 0||Y===!0,F=re.dataReady,se=T(b,ee);if(b.isDepthTexture)ue=M(b.format===pr,b.type),Ie&&(Re?t.texStorage2D(e.TEXTURE_2D,1,ue,ee.width,ee.height):t.texImage2D(e.TEXTURE_2D,0,ue,ee.width,ee.height,0,ie,Te,null));else if(b.isDataTexture)if(we.length>0){Re&&Ie&&t.texStorage2D(e.TEXTURE_2D,se,ue,we[0].width,we[0].height);for(let j=0,le=we.length;j<le;j++)ae=we[j],Re?F&&t.texSubImage2D(e.TEXTURE_2D,j,0,0,ae.width,ae.height,ie,Te,ae.data):t.texImage2D(e.TEXTURE_2D,j,ue,ae.width,ae.height,0,ie,Te,ae.data);b.generateMipmaps=!1}else Re?(Ie&&t.texStorage2D(e.TEXTURE_2D,se,ue,ee.width,ee.height),F&&te(b,ee,ie,Te)):t.texImage2D(e.TEXTURE_2D,0,ue,ee.width,ee.height,0,ie,Te,ee.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Re&&Ie&&t.texStorage3D(e.TEXTURE_2D_ARRAY,se,ue,we[0].width,we[0].height,ee.depth);for(let j=0,le=we.length;j<le;j++)if(ae=we[j],b.format!==rn)if(ie!==null)if(Re){if(F)if(b.layerUpdates.size>0){let pe=Zs(ae.width,ae.height,b.format,b.type);for(let ne of b.layerUpdates){let Ae=ae.data.subarray(ne*pe/ae.data.BYTES_PER_ELEMENT,(ne+1)*pe/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,j,0,0,ne,ae.width,ae.height,1,ie,Ae)}}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,j,0,0,0,ae.width,ae.height,ee.depth,ie,ae.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,j,ue,ae.width,ae.height,ee.depth,0,ae.data,0,0);else Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Re?F&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,j,0,0,0,ae.width,ae.height,ee.depth,ie,Te,ae.data):t.texImage3D(e.TEXTURE_2D_ARRAY,j,ue,ae.width,ae.height,ee.depth,0,ie,Te,ae.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Re&&Ie&&t.texStorage2D(e.TEXTURE_2D,se,ue,we[0].width,we[0].height);for(let j=0,le=we.length;j<le;j++)ae=we[j],b.format!==rn?ie!==null?Re?F&&t.compressedTexSubImage2D(e.TEXTURE_2D,j,0,0,ae.width,ae.height,ie,ae.data):t.compressedTexImage2D(e.TEXTURE_2D,j,ue,ae.width,ae.height,0,ae.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Re?F&&t.texSubImage2D(e.TEXTURE_2D,j,0,0,ae.width,ae.height,ie,Te,ae.data):t.texImage2D(e.TEXTURE_2D,j,ue,ae.width,ae.height,0,ie,Te,ae.data)}else if(b.isDataArrayTexture)if(Re){if(Ie&&t.texStorage3D(e.TEXTURE_2D_ARRAY,se,ue,ee.width,ee.height,ee.depth),F)if(b.layerUpdates.size>0){let j=Zs(ee.width,ee.height,b.format,b.type);for(let le of b.layerUpdates){let pe=ee.data.subarray(le*j/ee.data.BYTES_PER_ELEMENT,(le+1)*j/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,le,ee.width,ee.height,1,ie,Te,pe)}b.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ie,Te,ee.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,ue,ee.width,ee.height,ee.depth,0,ie,Te,ee.data);else if(b.isData3DTexture)Re?(Ie&&t.texStorage3D(e.TEXTURE_3D,se,ue,ee.width,ee.height,ee.depth),F&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ie,Te,ee.data)):t.texImage3D(e.TEXTURE_3D,0,ue,ee.width,ee.height,ee.depth,0,ie,Te,ee.data);else if(b.isFramebufferTexture){if(Ie)if(Re)t.texStorage2D(e.TEXTURE_2D,se,ue,ee.width,ee.height);else{let j=ee.width,le=ee.height;for(let pe=0;pe<se;pe++)t.texImage2D(e.TEXTURE_2D,pe,ue,j,le,0,ie,Te,null),j>>=1,le>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in e){let j=e.canvas;if(j.hasAttribute("layoutsubtree")||j.setAttribute("layoutsubtree","true"),ee.parentNode!==j){j.appendChild(ee),u.add(b),j.onpaint=le=>{let pe=le.changedElements;for(let ne of u)pe.includes(ne.image)&&(ne.needsUpdate=!0)},j.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,ee);else{let pe=e.RGBA,ne=e.RGBA,Ae=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,pe,ne,Ae,ee)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(we.length>0){if(Re&&Ie){let j=Je(we[0]);t.texStorage2D(e.TEXTURE_2D,se,ue,j.width,j.height)}for(let j=0,le=we.length;j<le;j++)ae=we[j],Re?F&&t.texSubImage2D(e.TEXTURE_2D,j,0,0,ie,Te,ae):t.texImage2D(e.TEXTURE_2D,j,ue,ie,Te,ae);b.generateMipmaps=!1}else if(Re){if(Ie){let j=Je(ee);t.texStorage2D(e.TEXTURE_2D,se,ue,j.width,j.height)}F&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,ie,Te,ee)}else t.texImage2D(e.TEXTURE_2D,0,ue,ie,Te,ee);m(b)&&x(W),oe.__version=re.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Ne(C,b,G){if(b.image.length!==6)return;let W=Ke(C,b),Y=b.source;t.bindTexture(e.TEXTURE_CUBE_MAP,C.__webglTexture,e.TEXTURE0+G);let re=r.get(Y);if(Y.version!==re.__version||W===!0){t.activeTexture(e.TEXTURE0+G);let oe=pt.getPrimaries(pt.workingColorSpace),Z=b.colorSpace===gn?null:pt.getPrimaries(b.colorSpace),ee=b.colorSpace===gn||oe===Z?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let ie=b.isCompressedTexture||b.image[0].isCompressedTexture,Te=b.image[0]&&b.image[0].isDataTexture,ue=[];for(let ne=0;ne<6;ne++)!ie&&!Te?ue[ne]=p(b.image[ne],!0,o.maxCubemapSize):ue[ne]=Te?b.image[ne].image:b.image[ne],ue[ne]=Nt(b,ue[ne]);let ae=ue[0],we=i.convert(b.format,b.colorSpace),Re=i.convert(b.type),Ie=_(b.internalFormat,we,Re,b.normalized,b.colorSpace),F=b.isVideoTexture!==!0,se=re.__version===void 0||W===!0,j=Y.dataReady,le=T(b,ae);$e(e.TEXTURE_CUBE_MAP,b);let pe;if(ie){F&&se&&t.texStorage2D(e.TEXTURE_CUBE_MAP,le,Ie,ae.width,ae.height);for(let ne=0;ne<6;ne++){pe=ue[ne].mipmaps;for(let Ae=0;Ae<pe.length;Ae++){let Me=pe[Ae];b.format!==rn?we!==null?F?j&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ae,0,0,Me.width,Me.height,we,Me.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ae,Ie,Me.width,Me.height,0,Me.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?j&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ae,0,0,Me.width,Me.height,we,Re,Me.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ae,Ie,Me.width,Me.height,0,we,Re,Me.data)}}}else{if(pe=b.mipmaps,F&&se){pe.length>0&&le++;let ne=Je(ue[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,le,Ie,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(Te){F?j&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,ue[ne].width,ue[ne].height,we,Re,ue[ne].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Ie,ue[ne].width,ue[ne].height,0,we,Re,ue[ne].data);for(let Ae=0;Ae<pe.length;Ae++){let st=pe[Ae].image[ne].image;F?j&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ae+1,0,0,st.width,st.height,we,Re,st.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ae+1,Ie,st.width,st.height,0,we,Re,st.data)}}else{F?j&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,we,Re,ue[ne]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Ie,we,Re,ue[ne]);for(let Ae=0;Ae<pe.length;Ae++){let Me=pe[Ae];F?j&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ae+1,0,0,we,Re,Me.image[ne]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ae+1,Ie,we,Re,Me.image[ne])}}}m(b)&&x(e.TEXTURE_CUBE_MAP),re.__version=Y.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function fe(C,b,G,W,Y,re){let oe=i.convert(G.format,G.colorSpace),Z=i.convert(G.type),ee=_(G.internalFormat,oe,Z,G.normalized,G.colorSpace),ie=r.get(b),Te=r.get(G);if(Te.__renderTarget=b,!ie.__hasExternalTextures){let ue=Math.max(1,b.width>>re),ae=Math.max(1,b.height>>re);Y===e.TEXTURE_3D||Y===e.TEXTURE_2D_ARRAY?t.texImage3D(Y,re,ee,ue,ae,b.depth,0,oe,Z,null):t.texImage2D(Y,re,ee,ue,ae,0,oe,Z,null)}t.bindFramebuffer(e.FRAMEBUFFER,C),xt(b)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,W,Y,Te.__webglTexture,0,gt(b)):(Y===e.TEXTURE_2D||Y>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,W,Y,Te.__webglTexture,re),t.bindFramebuffer(e.FRAMEBUFFER,null)}function Be(C,b,G){if(e.bindRenderbuffer(e.RENDERBUFFER,C),b.depthBuffer){let W=b.depthTexture,Y=W&&W.isDepthTexture?W.type:null,re=M(b.stencilBuffer,Y),oe=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;xt(b)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,gt(b),re,b.width,b.height):G?e.renderbufferStorageMultisample(e.RENDERBUFFER,gt(b),re,b.width,b.height):e.renderbufferStorage(e.RENDERBUFFER,re,b.width,b.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,oe,e.RENDERBUFFER,C)}else{let W=b.textures;for(let Y=0;Y<W.length;Y++){let re=W[Y],oe=i.convert(re.format,re.colorSpace),Z=i.convert(re.type),ee=_(re.internalFormat,oe,Z,re.normalized,re.colorSpace);xt(b)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,gt(b),ee,b.width,b.height):G?e.renderbufferStorageMultisample(e.RENDERBUFFER,gt(b),ee,b.width,b.height):e.renderbufferStorage(e.RENDERBUFFER,ee,b.width,b.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Tt(C,b,G){let W=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Y=r.get(b.depthTexture);if(Y.__renderTarget=b,(!Y.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),W){if(Y.__webglInit===void 0&&(Y.__webglInit=!0,b.depthTexture.addEventListener("dispose",A)),Y.__webglTexture===void 0){Y.__webglTexture=e.createTexture(),t.bindTexture(e.TEXTURE_CUBE_MAP,Y.__webglTexture),$e(e.TEXTURE_CUBE_MAP,b.depthTexture);let ie=i.convert(b.depthTexture.format),Te=i.convert(b.depthTexture.type),ue;b.depthTexture.format===hr?ue=e.DEPTH_COMPONENT24:b.depthTexture.format===pr&&(ue=e.DEPTH24_STENCIL8);for(let ae=0;ae<6;ae++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,ue,b.width,b.height,0,ie,Te,null)}}else V(b.depthTexture,0);let re=Y.__webglTexture,oe=gt(b),Z=W?e.TEXTURE_CUBE_MAP_POSITIVE_X+G:e.TEXTURE_2D,ee=b.depthTexture.format===pr?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(b.depthTexture.format===hr)xt(b)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ee,Z,re,0,oe):e.framebufferTexture2D(e.FRAMEBUFFER,ee,Z,re,0);else if(b.depthTexture.format===pr)xt(b)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ee,Z,re,0,oe):e.framebufferTexture2D(e.FRAMEBUFFER,ee,Z,re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ge(C){let b=r.get(C),G=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let W=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),W){let Y=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,W.removeEventListener("dispose",Y)};W.addEventListener("dispose",Y),b.__depthDisposeCallback=Y}b.__boundDepthTexture=W}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(G)for(let W=0;W<6;W++)Tt(b.__webglFramebuffer[W],C,W);else{let W=C.texture.mipmaps;W&&W.length>0?Tt(b.__webglFramebuffer[0],C,0):Tt(b.__webglFramebuffer,C,0)}else if(G){b.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[W]),b.__webglDepthbuffer[W]===void 0)b.__webglDepthbuffer[W]=e.createRenderbuffer(),Be(b.__webglDepthbuffer[W],C,!1);else{let Y=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,re=b.__webglDepthbuffer[W];e.bindRenderbuffer(e.RENDERBUFFER,re),e.framebufferRenderbuffer(e.FRAMEBUFFER,Y,e.RENDERBUFFER,re)}}else{let W=C.texture.mipmaps;if(W&&W.length>0?t.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=e.createRenderbuffer(),Be(b.__webglDepthbuffer,C,!1);else{let Y=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,re=b.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,re),e.framebufferRenderbuffer(e.FRAMEBUFFER,Y,e.RENDERBUFFER,re)}}t.bindFramebuffer(e.FRAMEBUFFER,null)}function qe(C,b,G){let W=r.get(C);b!==void 0&&fe(W.__webglFramebuffer,C,C.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),G!==void 0&&Ge(C)}function at(C){let b=C.texture,G=r.get(C),W=r.get(b);C.addEventListener("dispose",v);let Y=C.textures,re=C.isWebGLCubeRenderTarget===!0,oe=Y.length>1;if(oe||(W.__webglTexture===void 0&&(W.__webglTexture=e.createTexture()),W.__version=b.version,a.memory.textures++),re){G.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer[Z]=[];for(let ee=0;ee<b.mipmaps.length;ee++)G.__webglFramebuffer[Z][ee]=e.createFramebuffer()}else G.__webglFramebuffer[Z]=e.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer=[];for(let Z=0;Z<b.mipmaps.length;Z++)G.__webglFramebuffer[Z]=e.createFramebuffer()}else G.__webglFramebuffer=e.createFramebuffer();if(oe)for(let Z=0,ee=Y.length;Z<ee;Z++){let ie=r.get(Y[Z]);ie.__webglTexture===void 0&&(ie.__webglTexture=e.createTexture(),a.memory.textures++)}if(C.samples>0&&xt(C)===!1){G.__webglMultisampledFramebuffer=e.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Z=0;Z<Y.length;Z++){let ee=Y[Z];G.__webglColorRenderbuffer[Z]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,G.__webglColorRenderbuffer[Z]);let ie=i.convert(ee.format,ee.colorSpace),Te=i.convert(ee.type),ue=_(ee.internalFormat,ie,Te,ee.normalized,ee.colorSpace,C.isXRRenderTarget===!0),ae=gt(C);e.renderbufferStorageMultisample(e.RENDERBUFFER,ae,ue,C.width,C.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Z,e.RENDERBUFFER,G.__webglColorRenderbuffer[Z])}e.bindRenderbuffer(e.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=e.createRenderbuffer(),Be(G.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(re){t.bindTexture(e.TEXTURE_CUBE_MAP,W.__webglTexture),$e(e.TEXTURE_CUBE_MAP,b);for(let Z=0;Z<6;Z++)if(b.mipmaps&&b.mipmaps.length>0)for(let ee=0;ee<b.mipmaps.length;ee++)fe(G.__webglFramebuffer[Z][ee],C,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ee);else fe(G.__webglFramebuffer[Z],C,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);m(b)&&x(e.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(oe){for(let Z=0,ee=Y.length;Z<ee;Z++){let ie=Y[Z],Te=r.get(ie),ue=e.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ue=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(ue,Te.__webglTexture),$e(ue,ie),fe(G.__webglFramebuffer,C,ie,e.COLOR_ATTACHMENT0+Z,ue,0),m(ie)&&x(ue)}t.unbindTexture()}else{let Z=e.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Z=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(Z,W.__webglTexture),$e(Z,b),b.mipmaps&&b.mipmaps.length>0)for(let ee=0;ee<b.mipmaps.length;ee++)fe(G.__webglFramebuffer[ee],C,b,e.COLOR_ATTACHMENT0,Z,ee);else fe(G.__webglFramebuffer,C,b,e.COLOR_ATTACHMENT0,Z,0);m(b)&&x(Z),t.unbindTexture()}C.depthBuffer&&Ge(C)}function ze(C){let b=C.textures;for(let G=0,W=b.length;G<W;G++){let Y=b[G];if(m(Y)){let re=E(C),oe=r.get(Y).__webglTexture;t.bindTexture(re,oe),x(re),t.unbindTexture()}}}let ht=[],Ct=[];function zt(C){if(C.samples>0){if(xt(C)===!1){let b=C.textures,G=C.width,W=C.height,Y=e.COLOR_BUFFER_BIT,re=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,oe=r.get(C),Z=b.length>1;if(Z)for(let ie=0;ie<b.length;ie++)t.bindFramebuffer(e.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,oe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer);let ee=C.texture.mipmaps;ee&&ee.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,oe.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let ie=0;ie<b.length;ie++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Y|=e.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Y|=e.STENCIL_BUFFER_BIT)),Z){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,oe.__webglColorRenderbuffer[ie]);let Te=r.get(b[ie]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Te,0)}e.blitFramebuffer(0,0,G,W,0,0,G,W,Y,e.NEAREST),l===!0&&(ht.length=0,Ct.length=0,ht.push(e.COLOR_ATTACHMENT0+ie),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&(ht.push(re),Ct.push(re),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Ct)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ht))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Z)for(let ie=0;ie<b.length;ie++){t.bindFramebuffer(e.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.RENDERBUFFER,oe.__webglColorRenderbuffer[ie]);let Te=r.get(b[ie]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,oe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.TEXTURE_2D,Te,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let b=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[b])}}}function gt(C){return Math.min(o.maxSamples,C.samples)}function xt(C){let b=r.get(C);return C.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function O(C){let b=a.render.frame;f.get(C)!==b&&(f.set(C,b),C.update())}function Nt(C,b){let G=C.colorSpace,W=C.format,Y=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==Is&&G!==gn&&(pt.getTransfer(G)===it?(W!==rn||Y!==jt)&&Qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ct("WebGLTextures: Unsupported texture color space:",G)),b}function Je(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=N,this.getTextureUnits=L,this.setTextureUnits=H,this.setTexture2D=V,this.setTexture2DArray=X,this.setTexture3D=K,this.setTextureCube=Q,this.rebindTextures=qe,this.setupRenderTarget=at,this.updateRenderTargetMipmap=ze,this.updateMultisampleRenderTarget=zt,this.setupDepthRenderbuffer=Ge,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=xt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Wx(e,n){function t(r,o=gn){let i,a=pt.getTransfer(o);if(r===jt)return e.UNSIGNED_BYTE;if(r===ja)return e.UNSIGNED_SHORT_4_4_4_4;if(r===Qa)return e.UNSIGNED_SHORT_5_5_5_1;if(r===su)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===lu)return e.UNSIGNED_INT_10F_11F_11F_REV;if(r===iu)return e.BYTE;if(r===au)return e.SHORT;if(r===Ro)return e.UNSIGNED_SHORT;if(r===Za)return e.INT;if(r===Yn)return e.UNSIGNED_INT;if(r===Fn)return e.FLOAT;if(r===An)return e.HALF_FLOAT;if(r===cu)return e.ALPHA;if(r===fu)return e.RGB;if(r===rn)return e.RGBA;if(r===hr)return e.DEPTH_COMPONENT;if(r===pr)return e.DEPTH_STENCIL;if(r===gi)return e.RED;if(r===Ja)return e.RED_INTEGER;if(r===mr)return e.RG;if(r===es)return e.RG_INTEGER;if(r===ts)return e.RGBA_INTEGER;if(r===_i||r===vi||r===xi||r===Si)if(a===it)if(i=n.get("WEBGL_compressed_texture_s3tc_srgb"),i!==null){if(r===_i)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===vi)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===xi)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Si)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(i=n.get("WEBGL_compressed_texture_s3tc"),i!==null){if(r===_i)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===vi)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===xi)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Si)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===ns||r===rs||r===os||r===is)if(i=n.get("WEBGL_compressed_texture_pvrtc"),i!==null){if(r===ns)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===rs)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===os)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===is)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===as||r===ss||r===ls||r===cs||r===fs||r===Ei||r===us)if(i=n.get("WEBGL_compressed_texture_etc"),i!==null){if(r===as||r===ss)return a===it?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(r===ls)return a===it?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(r===cs)return i.COMPRESSED_R11_EAC;if(r===fs)return i.COMPRESSED_SIGNED_R11_EAC;if(r===Ei)return i.COMPRESSED_RG11_EAC;if(r===us)return i.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===ds||r===hs||r===ps||r===ms||r===gs||r===_s||r===vs||r===xs||r===Ss||r===Es||r===Ms||r===bs||r===Ts||r===ws)if(i=n.get("WEBGL_compressed_texture_astc"),i!==null){if(r===ds)return a===it?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===hs)return a===it?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===ps)return a===it?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===ms)return a===it?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===gs)return a===it?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===_s)return a===it?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===vs)return a===it?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===xs)return a===it?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Ss)return a===it?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Es)return a===it?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Ms)return a===it?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===bs)return a===it?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Ts)return a===it?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===ws)return a===it?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===As||r===Rs||r===ys)if(i=n.get("EXT_texture_compression_bptc"),i!==null){if(r===As)return a===it?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Rs)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===ys)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Cs||r===Ps||r===Mi||r===Ls)if(i=n.get("EXT_texture_compression_rgtc"),i!==null){if(r===Cs)return i.COMPRESSED_RED_RGTC1_EXT;if(r===Ps)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Mi)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Ls)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Xr?e.UNSIGNED_INT_24_8:e[r]!==void 0?e[r]:null}return{convert:t}}var Xx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$x=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,hl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){let r=new Ws(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=r}}getMesh(n){if(this.texture!==null&&this.mesh===null){let t=n.cameras[0].viewport,r=new an({vertexShader:Xx,fragmentShader:$x,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pt(new Lt(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pl=class extends bu{constructor(n,t){super();let r=this,o=null,i=1,a=null,s="local-floor",l=1,c=null,f=null,u=null,d=null,h=null,g=null,S=typeof XRWebGLBinding<"u",p=new hl,m={},x=t.getContextAttributes(),E=null,_=null,M=[],T=[],A=new et,v=null,w=null,y=new Po;y.viewport=new Dt;let P=new Po;P.viewport=new Dt;let D=[y,P],N=new Ou,L=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let te=M[q];return te===void 0&&(te=new wi,M[q]=te),te.getTargetRaySpace()},this.getControllerGrip=function(q){let te=M[q];return te===void 0&&(te=new wi,M[q]=te),te.getGripSpace()},this.getHand=function(q){let te=M[q];return te===void 0&&(te=new wi,M[q]=te),te.getHandSpace()};function B(q){let te=T.indexOf(q.inputSource);if(te===-1)return;let ve=M[te];ve!==void 0&&(ve.update(q.inputSource,q.frame,c||a),ve.dispatchEvent({type:q.type,data:q.inputSource}))}function I(){o.removeEventListener("select",B),o.removeEventListener("selectstart",B),o.removeEventListener("selectend",B),o.removeEventListener("squeeze",B),o.removeEventListener("squeezestart",B),o.removeEventListener("squeezeend",B),o.removeEventListener("end",I),o.removeEventListener("inputsourceschange",V);for(let q=0;q<M.length;q++){let te=T[q];te!==null&&(T[q]=null,M[q].disconnect(te))}L=null,H=null,p.reset();for(let q in m)delete m[q];if(n.setRenderTarget(E),h=null,d=null,u=null,o=null,_=null,Ke.stop(),r.isPresenting=!1,n.setPixelRatio(v),n.setSize(A.width,A.height,!1),w!==null){let q=w.camera;q.fov=w.fov,q.zoom=w.zoom,q.updateProjectionMatrix(),w=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){i=q,r.isPresenting===!0&&Qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){s=q,r.isPresenting===!0&&Qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return u===null&&S&&(u=new XRWebGLBinding(o,t)),u},this.getFrame=function(){return g},this.getSession=function(){return o},this.setSession=async function(q){if(o=q,o!==null){if(E=n.getRenderTarget(),o.addEventListener("select",B),o.addEventListener("selectstart",B),o.addEventListener("selectend",B),o.addEventListener("squeeze",B),o.addEventListener("squeezestart",B),o.addEventListener("squeezeend",B),o.addEventListener("end",I),o.addEventListener("inputsourceschange",V),x.xrCompatible!==!0&&await t.makeXRCompatible(),v=n.getPixelRatio(),n.getSize(A),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,Ne=null,fe=null;x.depth&&(fe=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=x.stencil?pr:hr,Ne=x.stencil?Xr:Yn);let Be={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(Be),o.updateRenderState({layers:[d]}),n.setPixelRatio(1),n.setSize(d.textureWidth,d.textureHeight,!1),_=new on(d.textureWidth,d.textureHeight,{format:rn,type:jt,depthTexture:new Co(d.textureWidth,d.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:x.stencil,colorSpace:n.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ve={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:i};h=new XRWebGLLayer(o,t,ve),o.updateRenderState({baseLayer:h}),n.setPixelRatio(1),n.setSize(h.framebufferWidth,h.framebufferHeight,!1),_=new on(h.framebufferWidth,h.framebufferHeight,{format:rn,type:jt,colorSpace:n.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await o.requestReferenceSpace(s),Ke.setContext(o),Ke.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function V(q){for(let te=0;te<q.removed.length;te++){let ve=q.removed[te],Ne=T.indexOf(ve);Ne>=0&&(T[Ne]=null,M[Ne].disconnect(ve))}for(let te=0;te<q.added.length;te++){let ve=q.added[te],Ne=T.indexOf(ve);if(Ne===-1){for(let Be=0;Be<M.length;Be++)if(Be>=T.length){T.push(ve),Ne=Be;break}else if(T[Be]===null){T[Be]=ve,Ne=Be;break}if(Ne===-1)break}let fe=M[Ne];fe&&fe.connect(ve)}}let X=new J,K=new J;function Q(q,te,ve){X.setFromMatrixPosition(te.matrixWorld),K.setFromMatrixPosition(ve.matrixWorld);let Ne=X.distanceTo(K),fe=te.projectionMatrix.elements,Be=ve.projectionMatrix.elements,Tt=fe[14]/(fe[10]-1),Ge=fe[14]/(fe[10]+1),qe=(fe[9]+1)/fe[5],at=(fe[9]-1)/fe[5],ze=(fe[8]-1)/fe[0],ht=(Be[8]+1)/Be[0],Ct=Tt*ze,zt=Tt*ht,gt=Ne/(-ze+ht),xt=gt*-ze;if(te.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(xt),q.translateZ(gt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),fe[10]===-1)q.projectionMatrix.copy(te.projectionMatrix),q.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let O=Tt+gt,Nt=Ge+gt,Je=Ct-xt,C=zt+(Ne-xt),b=qe*Ge/Nt*O,G=at*Ge/Nt*O;q.projectionMatrix.makePerspective(Je,C,b,G,O,Nt),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function ge(q,te){te===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(te.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(o===null)return;let te=q.near,ve=q.far;p.texture!==null&&(p.depthNear>0&&(te=p.depthNear),p.depthFar>0&&(ve=p.depthFar)),N.near=P.near=y.near=te,N.far=P.far=y.far=ve,(L!==N.near||H!==N.far)&&(o.updateRenderState({depthNear:N.near,depthFar:N.far}),L=N.near,H=N.far),N.layers.mask=q.layers.mask|6,y.layers.mask=N.layers.mask&-5,P.layers.mask=N.layers.mask&-3;let Ne=q.parent,fe=N.cameras;ge(N,Ne);for(let Be=0;Be<fe.length;Be++)ge(fe[Be],Ne);fe.length===2?Q(N,y,P):N.projectionMatrix.copy(y.projectionMatrix),w===null&&q.isPerspectiveCamera&&(w={camera:q,fov:q.fov,zoom:q.zoom}),xe(q,N,Ne)};function xe(q,te,ve){ve===null?q.matrix.copy(te.matrixWorld):(q.matrix.copy(ve.matrixWorld),q.matrix.invert(),q.matrix.multiply(te.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(te.projectionMatrix),q.projectionMatrixInverse.copy(te.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Tu*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(N)},this.getCameraTexture=function(q){return m[q]};let De=null;function $e(q,te){if(f=te.getViewerPose(c||a),g=te,f!==null){let ve=f.views;h!==null&&(n.setRenderTargetFramebuffer(_,h.framebuffer),n.setRenderTarget(_));let Ne=!1;ve.length!==N.cameras.length&&(N.cameras.length=0,Ne=!0);for(let Ge=0;Ge<ve.length;Ge++){let qe=ve[Ge],at=null;if(h!==null)at=h.getViewport(qe);else{let ht=u.getViewSubImage(d,qe);at=ht.viewport,Ge===0&&(n.setRenderTargetTextures(_,ht.colorTexture,ht.depthStencilTexture),n.setRenderTarget(_))}let ze=D[Ge];ze===void 0&&(ze=new Po,ze.layers.enable(Ge),ze.viewport=new Dt,D[Ge]=ze),ze.matrix.fromArray(qe.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray(qe.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set(at.x,at.y,at.width,at.height),Ge===0&&(N.matrix.copy(ze.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ne===!0&&N.cameras.push(ze)}let fe=o.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&S){u=r.getBinding();let Ge=u.getDepthInformation(ve[0]);Ge&&Ge.isValid&&Ge.texture&&p.init(Ge,o.renderState)}if(fe&&fe.includes("camera-access")&&S){n.state.unbindTexture(),u=r.getBinding();for(let Ge=0;Ge<ve.length;Ge++){let qe=ve[Ge].camera;if(qe){let at=m[qe];at||(at=new Ws,m[qe]=at);let ze=u.getCameraImage(qe);at.sourceTexture=ze}}}}for(let ve=0;ve<M.length;ve++){let Ne=T[ve],fe=M[ve];Ne!==null&&fe!==void 0&&fe.update(Ne,te,c||a)}De&&De(q,te),te.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:te}),g=null}let Ke=new gd;Ke.setAnimationLoop($e),this.setAnimationLoop=function(q){De=q},this.dispose=function(){}}},Kx=new Jt,Md=new Ve;Md.set(-1,0,0,0,1,0,0,0,1);function Yx(e,n){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function r(p,m){m.color.getRGB(p.fogColor.value,$s(e)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function o(p,m,x,E,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?i(p,m):m.isMeshLambertMaterial?(i(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(i(p,m),u(p,m)):m.isMeshPhongMaterial?(i(p,m),f(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(i(p,m),d(p,m),m.isMeshPhysicalMaterial&&h(p,m,_)):m.isMeshMatcapMaterial?(i(p,m),g(p,m)):m.isMeshDepthMaterial?i(p,m):m.isMeshDistanceMaterial?(i(p,m),S(p,m)):m.isMeshNormalMaterial?i(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&s(p,m)):m.isPointsMaterial?l(p,m,x,E):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function i(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Wt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Wt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let x=n.get(m),E=x.envMap,_=x.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(Kx.makeRotationFromEuler(_)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Md),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function s(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,x,E){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=E*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function f(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function h(p,m,x){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Wt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function S(p,m){let x=n.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function qx(e,n,t,r){let o={},i={},a=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,M){let T=M.program;r.uniformBlockBinding(_,T)}function c(_,M){let T=o[_.id];T===void 0&&(p(_),T=f(_),o[_.id]=T,_.addEventListener("dispose",x));let A=M.program;r.updateUBOMapping(_,A);let v=n.render.frame;i[_.id]!==v&&(d(_),i[_.id]=v)}function f(_){let M=u();_.__bindingPointIndex=M;let T=e.createBuffer(),A=_.__size,v=_.usage;return e.bindBuffer(e.UNIFORM_BUFFER,T),e.bufferData(e.UNIFORM_BUFFER,A,v),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,M,T),T}function u(){for(let _=0;_<s;_++)if(a.indexOf(_)===-1)return a.push(_),_;return ct("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let M=o[_.id],T=_.uniforms,A=_.__cache;e.bindBuffer(e.UNIFORM_BUFFER,M);for(let v=0,w=T.length;v<w;v++){let y=T[v];if(Array.isArray(y))for(let P=0,D=y.length;P<D;P++)h(y[P],v,P,A);else h(y,v,0,A)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(_,M,T,A){if(S(_,M,T,A)===!0){let v=_.__offset,w=_.value;if(Array.isArray(w)){let y=0;for(let P=0;P<w.length;P++){let D=w[P],N=m(D);g(D,_.__data,y),typeof D!="number"&&typeof D!="boolean"&&!D.isMatrix3&&!ArrayBuffer.isView(D)&&(y+=N.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(w,_.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,v,_.__data)}}function g(_,M,T){typeof _=="number"||typeof _=="boolean"?M[0]=_:_.isMatrix3?(M[0]=_.elements[0],M[1]=_.elements[1],M[2]=_.elements[2],M[3]=0,M[4]=_.elements[3],M[5]=_.elements[4],M[6]=_.elements[5],M[7]=0,M[8]=_.elements[6],M[9]=_.elements[7],M[10]=_.elements[8],M[11]=0):ArrayBuffer.isView(_)?M.set(new _.constructor(_.buffer,_.byteOffset,M.length)):_.toArray(M,T)}function S(_,M,T,A){let v=_.value,w=M+"_"+T;if(A[w]===void 0)return typeof v=="number"||typeof v=="boolean"?A[w]=v:ArrayBuffer.isView(v)?A[w]=v.slice():A[w]=v.clone(),!0;{let y=A[w];if(typeof v=="number"||typeof v=="boolean"){if(y!==v)return A[w]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(y.equals(v)===!1)return y.copy(v),!0}}return!1}function p(_){let M=_.uniforms,T=0,A=16;for(let w=0,y=M.length;w<y;w++){let P=Array.isArray(M[w])?M[w]:[M[w]];for(let D=0,N=P.length;D<N;D++){let L=P[D],H=Array.isArray(L.value)?L.value:[L.value];for(let B=0,I=H.length;B<I;B++){let V=H[B],X=m(V),K=T%A,Q=K%X.boundary,ge=K+Q;T+=Q,ge!==0&&A-ge<X.storage&&(T+=A-ge),L.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=T,T+=X.storage}}}let v=T%A;return v>0&&(T+=A-v),_.__size=T,_.__cache={},this}function m(_){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?Qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Qe("WebGLRenderer: Unsupported uniform value type.",_),M}function x(_){let M=_.target;M.removeEventListener("dispose",x);let T=a.indexOf(M.__bindingPointIndex);a.splice(T,1),e.deleteBuffer(o[M.id]),delete o[M.id],delete i[M.id]}function E(){for(let _ in o)e.deleteBuffer(o[_]);a=[],o={},i={}}return{bind:l,update:c,dispose:E}}var Zx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yn=null;function jx(){return yn===null&&(yn=new qn(Zx,16,16,mr,An),yn.name="DFG_LUT",yn.minFilter=Et,yn.magFilter=Et,yn.wrapS=pi,yn.wrapT=pi,yn.generateMipmaps=!1,yn.needsUpdate=!0),yn}var md=class{constructor(n={}){let{canvas:t=xu(),context:r=null,depth:o=!0,stencil:i=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:h=jt}=n;this.isWebGLRenderer=!0;let g;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=r.getContextAttributes().alpha}else g=a;let S=h,p=new Set([ts,es,Ja]),m=new Set([jt,Yn,Ro,Xr,ja,Qa]),x=new Uint32Array(4),E=new Int32Array(4),_=new J,M=null,T=null,A=[],v=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,P=!1,D=null,N=null,L=null,H=null;this._outputColorSpace=$r;let B=0,I=0,V=null,X=-1,K=null,Q=new Dt,ge=new Dt,xe=null,De=new ye(0),$e=0,Ke=t.width,q=t.height,te=1,ve=null,Ne=null,fe=new Dt(0,0,Ke,q),Be=new Dt(0,0,Ke,q),Tt=!1,Ge=new zs,qe=!1,at=!1,ze=new Jt,ht=new J,Ct=new Dt,zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},gt=!1;function xt(){return V===null?te:1}let O=r;function Nt(R,U){return t.getContext(R,U)}let Je,C,b,G,W,Y,re,oe,Z,ee,ie,Te,ue,ae,we,Re,Ie,F,se,j,le,pe,ne;try{let R={alpha:!0,depth:o,stencil:i,antialias:s,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",st,!1),t.addEventListener("webglcontextrestored",Ze,!1),t.addEventListener("webglcontextcreationerror",hn,!1),O===null){let U="webgl2";if(O=Nt(U,R),O===null)throw Nt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ae()}catch(R){throw t.removeEventListener("webglcontextlost",st,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",hn,!1),ct("WebGLRenderer: "+R.message),R}function Ae(){Je=new ov(O),Je.init(),le=new Wx(O,Je),C=new Y_(O,Je,n,le),b=new zx(O,Je),C.reversedDepthBuffer&&d&&b.buffers.depth.setReversed(!0),N=O.createFramebuffer(),L=O.createFramebuffer(),H=O.createFramebuffer(),G=new sv(O),W=new yx,Y=new Vx(O,Je,b,W,C,le,G),re=new rv(y),oe=new c0(O),pe=new $_(O,oe),Z=new iv(O,oe,G,pe),ee=new cv(O,Z,oe,pe,G),F=new lv(O,C,Y),we=new q_(W),ie=new Rx(y,re,Je,C,pe,we),Te=new Yx(y,W),ue=new Px,ae=new Fx(Je),Ie=new X_(y,re,b,ee,g,l),Re=new kx(y,ee,C),ne=new qx(O,G,C,b),se=new K_(O,Je,G),j=new av(O,Je,G),G.programs=ie.programs,y.capabilities=C,y.extensions=Je,y.properties=W,y.renderLists=ue,y.shadowMap=Re,y.state=b,y.info=G}S!==jt&&(w=new uv(S,t.width,t.height,s,o,i));let Me=new pl(y,O);this.xr=Me,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let R=Je.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Je.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(R){R!==void 0&&(te=R,this.setSize(Ke,q,!1))},this.getSize=function(R){return R.set(Ke,q)},this.setSize=function(R,U,$=!0){if(Me.isPresenting){Qe("WebGLRenderer: Can't change size while VR device is presenting.");return}Ke=R,q=U,t.width=Math.floor(R*te),t.height=Math.floor(U*te),$===!0&&(t.style.width=R+"px",t.style.height=U+"px"),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,R,U)},this.getDrawingBufferSize=function(R){return R.set(Ke*te,q*te).floor()},this.setDrawingBufferSize=function(R,U,$){Ke=R,q=U,te=$,t.width=Math.floor(R*$),t.height=Math.floor(U*$),this.setViewport(0,0,R,U)},this.setEffects=function(R){if(S===jt){ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let U=0;U<R.length;U++)if(R[U].isOutputPass===!0){Qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(Q)},this.getViewport=function(R){return R.copy(fe)},this.setViewport=function(R,U,$,k){R.isVector4?fe.set(R.x,R.y,R.z,R.w):fe.set(R,U,$,k),b.viewport(Q.copy(fe).multiplyScalar(te).round())},this.getScissor=function(R){return R.copy(Be)},this.setScissor=function(R,U,$,k){R.isVector4?Be.set(R.x,R.y,R.z,R.w):Be.set(R,U,$,k),b.scissor(ge.copy(Be).multiplyScalar(te).round())},this.getScissorTest=function(){return Tt},this.setScissorTest=function(R){b.setScissorTest(Tt=R)},this.setOpaqueSort=function(R){ve=R},this.setTransparentSort=function(R){Ne=R},this.getClearColor=function(R){return R.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(R=!0,U=!0,$=!0){let k=0;if(R){let z=!1;if(V!==null){let he=V.texture.format;z=p.has(he)}if(z){let he=V.texture.type,_e=m.has(he),de=Ie.getClearColor(),Se=Ie.getClearAlpha(),be=de.r,Fe=de.g,ke=de.b;_e?(x[0]=be,x[1]=Fe,x[2]=ke,x[3]=Se,O.clearBufferuiv(O.COLOR,0,x)):(E[0]=be,E[1]=Fe,E[2]=ke,E[3]=Se,O.clearBufferiv(O.COLOR,0,E))}else k|=O.COLOR_BUFFER_BIT}U&&(k|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(k|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&O.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),D=R},this.dispose=function(){t.removeEventListener("webglcontextlost",st,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",hn,!1),Ie.dispose(),ue.dispose(),ae.dispose(),W.dispose(),re.dispose(),ee.dispose(),pe.dispose(),ne.dispose(),ie.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",Yc),Me.removeEventListener("sessionend",qc),cr.stop()};function st(R){R.preventDefault(),Hs("WebGLRenderer: Context Lost."),P=!0}function Ze(){Hs("WebGLRenderer: Context Restored."),P=!1;let R=G.autoReset,U=Re.enabled,$=Re.autoUpdate,k=Re.needsUpdate,z=Re.type;Ae(),G.autoReset=R,Re.enabled=U,Re.autoUpdate=$,Re.needsUpdate=k,Re.type=z}function hn(R){ct("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function bn(R){let U=R.target;U.removeEventListener("dispose",bn),jm(U)}function jm(R){Qm(R),W.remove(R)}function Qm(R){let U=W.get(R).programs;U!==void 0&&(U.forEach(function($){ie.releaseProgram($)}),R.isShaderMaterial&&ie.releaseShaderCache(R))}this.renderBufferDirect=function(R,U,$,k,z,he){U===null&&(U=zt);let _e=z.isMesh&&z.matrixWorld.determinantAffine()<0,de=t0(R,U,$,k,z);b.setMaterial(k,_e);let Se=$.index,be=1;if(k.wireframe===!0){if(Se=Z.getWireframeAttribute($),Se===void 0)return;be=2}let Fe=$.drawRange,ke=$.attributes.position,Ee=Fe.start*be,je=(Fe.start+Fe.count)*be;he!==null&&(Ee=Math.max(Ee,he.start*be),je=Math.min(je,(he.start+he.count)*be)),Se!==null?(Ee=Math.max(Ee,0),je=Math.min(je,Se.count)):ke!=null&&(Ee=Math.max(Ee,0),je=Math.min(je,ke.count));let St=je-Ee;if(St<0||St===1/0)return;pe.setup(z,k,de,$,Se);let ut,rt=se;if(Se!==null&&(ut=oe.get(Se),rt=j,rt.setIndex(ut)),z.isMesh)k.wireframe===!0?(b.setLineWidth(k.wireframeLinewidth*xt()),rt.setMode(O.LINES)):rt.setMode(O.TRIANGLES);else if(z.isLine){let Ft=k.linewidth;Ft===void 0&&(Ft=1),b.setLineWidth(Ft*xt()),z.isLineSegments?rt.setMode(O.LINES):z.isLineLoop?rt.setMode(O.LINE_LOOP):rt.setMode(O.LINE_STRIP)}else z.isPoints?rt.setMode(O.POINTS):z.isSprite&&rt.setMode(O.TRIANGLES);if(z.isBatchedMesh)if(Je.get("WEBGL_multi_draw"))rt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ft=z._multiDrawStarts,me=z._multiDrawCounts,Bt=z._multiDrawCount,Ye=Se?oe.get(Se).bytesPerElement:1,nn=W.get(k).currentProgram.getUniforms();for(let Tn=0;Tn<Bt;Tn++)nn.setValue(O,"_gl_DrawID",Tn),rt.render(Ft[Tn]/Ye,me[Tn])}else if(z.isInstancedMesh)rt.renderInstances(Ee,St,z.count);else if($.isInstancedBufferGeometry){let Ft=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,me=Math.min($.instanceCount,Ft);rt.renderInstances(Ee,St,me)}else rt.render(Ee,St)};function Kc(R,U,$,k){D!==null&&R.isNodeMaterial&&D.setObject(k,R),qe===!0&&we.setState(R,$,!1),R.transparent===!0&&R.side===qt&&R.forceSinglePass===!1?(R.side=Wt,R.needsUpdate=!0,si(R,U,k),R.side=zr,R.needsUpdate=!0,si(R,U,k),R.side=qt):si(R,U,k)}this.compile=function(R,U,$=null){$===null&&($=R),D!==null&&D.renderStart(R,U,$),T=ae.get($),T.init(U),v.push(T),$.traverseVisible(function(z){z.isLight&&z.layers.test(U.layers)&&(T.pushLight(z),z.castShadow&&T.pushShadow(z))}),R!==$&&R.traverseVisible(function(z){z.isLight&&z.layers.test(U.layers)&&(T.pushLight(z),z.castShadow&&T.pushShadow(z))}),T.setupLights(),D!==null&&D.updateLights(T.state.lightsArray),at=this.localClippingEnabled,qe=we.init(this.clippingPlanes,at),qe===!0&&we.setGlobalState(this.clippingPlanes,U),D!==null&&Re.render(T.state.shadowsArray,$,U);let k=new Set;return R.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let he=z.material;if(he)if(Array.isArray(he))for(let _e=0;_e<he.length;_e++){let de=he[_e];Kc(de,$,U,z),k.add(de)}else Kc(he,$,U,z),k.add(he)}),T=v.pop(),D!==null&&D.renderEnd(),k},this.compileAsync=function(R,U,$=null){let k=this.compile(R,U,$);return new Promise(z=>{function he(){if(k.forEach(function(_e){let Se=W.get(_e).currentProgram;(Se===void 0||Se.isReady())&&k.delete(_e)}),k.size===0){z(R);return}setTimeout(he,10)}Je.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let La=null;function Jm(R){La&&La(R)}function Yc(){cr.stop()}function qc(){cr.start()}let cr=new gd;cr.setAnimationLoop(Jm),typeof self<"u"&&cr.setContext(self),this.setAnimationLoop=function(R){La=R,Me.setAnimationLoop(R),R===null?cr.stop():cr.start()},Me.addEventListener("sessionstart",Yc),Me.addEventListener("sessionend",qc),this.render=function(R,U){if(U!==void 0&&U.isCamera!==!0){ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;D!==null&&D.renderStart(R,U);let $=Me.enabled===!0&&Me.isPresenting===!0,k=w!==null&&(V===null||$)&&w.begin(y,V);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(U),U=Me.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,U,V),T=ae.get(R,v.length),T.init(U),T.state.textureUnits=Y.getTextureUnits(),v.push(T),ze.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Ge.setFromProjectionMatrix(ze,Os,U.reversedDepth),at=this.localClippingEnabled,qe=we.init(this.clippingPlanes,at),M=ue.get(R,A.length),M.init(),A.push(M),Me.enabled===!0&&Me.isPresenting===!0){let _e=y.xr.getDepthSensingMesh();_e!==null&&Da(_e,U,-1/0,y.sortObjects)}Da(R,U,0,y.sortObjects),M.finish(),D!==null&&D.updateLights(T.state.lightsArray),y.sortObjects===!0&&M.sort(ve,Ne),gt=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,gt&&Ie.addToRenderList(M,R),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),qe===!0&&we.beginShadows();let z=T.state.shadowsArray;if(Re.render(z,R,U),qe===!0&&we.endShadows(),(k&&w.hasRenderPass())===!1){let _e=M.opaque,de=M.transmissive;if(T.setupLights(),U.isArrayCamera){let Se=U.cameras;if(de.length>0)for(let be=0,Fe=Se.length;be<Fe;be++){let ke=Se[be];jc(_e,de,R,ke)}gt&&Ie.render(R);for(let be=0,Fe=Se.length;be<Fe;be++){let ke=Se[be];Zc(M,R,ke,ke.viewport)}}else de.length>0&&jc(_e,de,R,U),gt&&Ie.render(R),Zc(M,R,U)}V!==null&&I===0&&(Y.updateMultisampleRenderTarget(V),Y.updateRenderTargetMipmap(V)),k&&w.end(y),R.isScene===!0&&R.onAfterRender(y,R,U),pe.resetDefaultState(),X=-1,K=null,v.pop(),v.length>0?(T=v[v.length-1],Y.setTextureUnits(T.state.textureUnits),qe===!0&&we.setGlobalState(y.clippingPlanes,T.state.camera)):T=null,A.pop(),A.length>0?M=A[A.length-1]:M=null,D!==null&&D.renderEnd()};function Da(R,U,$,k){if(R.visible===!1)return;if(R.layers.test(U.layers)){if(R.isGroup)$=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(U);else if(R.isLightProbeGrid)T.pushLightProbeGrid(R);else if(R.isLight)T.pushLight(R),R.castShadow&&T.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||R.intersectsFrustum(Ge)){k&&Ct.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ze);let _e=ee.update(R),de=R.material;de.visible&&M.push(R,_e,de,$,Ct.z,null,U)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||R.intersectsFrustum(Ge))){let _e=ee.update(R),de=R.material;if(k&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ct.copy(R.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Ct.copy(_e.boundingSphere.center)),Ct.applyMatrix4(R.matrixWorld).applyMatrix4(ze)),Array.isArray(de)){let Se=_e.groups;for(let be=0,Fe=Se.length;be<Fe;be++){let ke=Se[be],Ee=de[ke.materialIndex];Ee&&Ee.visible&&M.push(R,_e,Ee,$,Ct.z,ke,U)}}else de.visible&&M.push(R,_e,de,$,Ct.z,null,U)}}let he=R.children;for(let _e=0,de=he.length;_e<de;_e++)Da(he[_e],U,$,k)}function Zc(R,U,$,k){let{opaque:z,transmissive:he,transparent:_e}=R;T.setupLightsView($),qe===!0&&we.setGlobalState(y.clippingPlanes,$),k&&b.viewport(Q.copy(k)),z.length>0&&ai(z,U,$),he.length>0&&ai(he,U,$),_e.length>0&&ai(_e,U,$),b.buffers.depth.setTest(!0),b.buffers.depth.setMask(!0),b.buffers.color.setMask(!0),b.setPolygonOffset(!1)}function jc(R,U,$,k){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[k.id]===void 0){let Ee=Je.has("EXT_color_buffer_half_float")||Je.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[k.id]=new on(1,1,{generateMipmaps:!0,type:Ee?An:jt,minFilter:Zt,samples:Math.max(4,C.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}let he=T.state.transmissionRenderTarget[k.id],_e=k.viewport||Q;he.setSize(_e.z*y.transmissionResolutionScale,_e.w*y.transmissionResolutionScale);let de=y.getRenderTarget(),Se=y.getActiveCubeFace(),be=y.getActiveMipmapLevel();y.setRenderTarget(he),y.getClearColor(De),$e=y.getClearAlpha(),$e<1&&y.setClearColor(16777215,.5),y.clear(),gt&&Ie.render($);let Fe=y.toneMapping;y.toneMapping=pn;let ke=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),T.setupLightsView(k),qe===!0&&we.setGlobalState(y.clippingPlanes,k),ai(R,$,k),Y.updateMultisampleRenderTarget(he),Y.updateRenderTargetMipmap(he),Je.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let je=0,St=U.length;je<St;je++){let ut=U[je],{object:rt,geometry:Ft,material:me,group:Bt}=ut;if(me.side===qt&&rt.layers.test(k.layers)){let Ye=me.side;me.side=Wt,me.needsUpdate=!0,Qc(rt,$,k,Ft,me,Bt),me.side=Ye,me.needsUpdate=!0,Ee=!0}}Ee===!0&&(Y.updateMultisampleRenderTarget(he),Y.updateRenderTargetMipmap(he))}y.setRenderTarget(de,Se,be),y.setClearColor(De,$e),ke!==void 0&&(k.viewport=ke),y.toneMapping=Fe}function ai(R,U,$){let k=U.isScene===!0?U.overrideMaterial:null;for(let z=0,he=R.length;z<he;z++){let _e=R[z],{object:de,geometry:Se,group:be}=_e,Fe=_e.material;Fe.allowOverride===!0&&k!==null&&(Fe=k),de.layers.test($.layers)&&Qc(de,U,$,Se,Fe,be)}}function Qc(R,U,$,k,z,he){D!==null&&z.isNodeMaterial&&D.setObject(R,z),R.onBeforeRender(y,U,$,k,z,he),R.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),z.onBeforeRender(y,U,$,k,R,he),z.transparent===!0&&z.side===qt&&z.forceSinglePass===!1?(z.side=Wt,z.needsUpdate=!0,y.renderBufferDirect($,U,k,z,R,he),z.side=zr,z.needsUpdate=!0,y.renderBufferDirect($,U,k,z,R,he),z.side=qt):y.renderBufferDirect($,U,k,z,R,he),R.onAfterRender(y,U,$,k,z,he)}function si(R,U,$){U.isScene!==!0&&(U=zt);let k=W.get(R),z=T.state.lights,he=T.state.shadowsArray,_e=z.state.version,de=ie.getParameters(R,z.state,he,U,$,T.state.lightProbeGridArray),Se=ie.getProgramCacheKey(de),be=k.programs;k.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?U.environment:null,k.fog=U.fog;let Fe=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;k.envMap=re.get(R.envMap||k.environment,Fe),k.envMapRotation=k.environment!==null&&R.envMap===null?U.environmentRotation:R.envMapRotation,be===void 0&&(R.addEventListener("dispose",bn),be=new Map,k.programs=be);let ke=be.get(Se);if(ke!==void 0){if(k.currentProgram===ke&&k.lightsStateVersion===_e)return ef(R,de),ke}else de.uniforms=ie.getUniforms(R),D!==null&&R.isNodeMaterial&&D.build(R,$,de),R.onBeforeCompile(de,y),ke=ie.acquireProgram(de,Se),be.set(Se,ke),k.uniforms=de.uniforms;let Ee=k.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ee.clippingPlanes=we.uniform),ef(R,de),k.needsLights=r0(R),k.lightsStateVersion=_e,k.needsLights&&(Ee.ambientLightColor.value=z.state.ambient,Ee.lightProbe.value=z.state.probe,Ee.sunLights.value=z.state.sun,Ee.sunLightShadows.value=z.state.sunShadow,Ee.directionalLights.value=z.state.directional,Ee.directionalLightShadows.value=z.state.directionalShadow,Ee.spotLights.value=z.state.spot,Ee.spotLightShadows.value=z.state.spotShadow,Ee.rectAreaLights.value=z.state.rectArea,Ee.ltc_1.value=z.state.rectAreaLTC1,Ee.ltc_2.value=z.state.rectAreaLTC2,Ee.pointLights.value=z.state.point,Ee.pointLightShadows.value=z.state.pointShadow,Ee.hemisphereLights.value=z.state.hemi,Ee.sunShadowMatrix.value=z.state.sunShadowMatrix,Ee.sunShadowCascade.value=z.state.sunShadowCascade,Ee.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ee.spotLightMatrix.value=z.state.spotLightMatrix,Ee.spotLightMap.value=z.state.spotLightMap,Ee.pointShadowMatrix.value=z.state.pointShadowMatrix),k.lightProbeGrid=T.state.lightProbeGridArray.length>0,k.currentProgram=ke,k.uniformsList=null,ke}function Jc(R){if(R.uniformsList===null){let U=R.currentProgram.getUniforms();R.uniformsList=jr.seqWithValue(U.seq,R.uniforms)}return R.uniformsList}function ef(R,U){let $=W.get(R);$.outputColorSpace=U.outputColorSpace,$.batching=U.batching,$.batchingColor=U.batchingColor,$.instancing=U.instancing,$.instancingColor=U.instancingColor,$.instancingMorph=U.instancingMorph,$.skinning=U.skinning,$.morphTargets=U.morphTargets,$.morphNormals=U.morphNormals,$.morphColors=U.morphColors,$.morphTargetsCount=U.morphTargetsCount,$.numClippingPlanes=U.numClippingPlanes,$.numIntersection=U.numClipIntersection,$.vertexAlphas=U.vertexAlphas,$.vertexTangents=U.vertexTangents,$.toneMapping=U.toneMapping}function e0(R,U){if(R.length===0)return null;if(R.length===1)return R[0].texture!==null?R[0]:null;_.setFromMatrixPosition(U.matrixWorld);for(let $=0,k=R.length;$<k;$++){let z=R[$];if(z.texture!==null&&z.boundingBox.containsPoint(_))return z}return null}function t0(R,U,$,k,z){U.isScene!==!0&&(U=zt),Y.resetTextureUnits();let he=U.fog,_e=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?U.environment:null,de=V===null?y.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:pt.workingColorSpace,Se=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,be=re.get(k.envMap||_e,Se),Fe=k.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ke=!!$.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Ee=!!$.morphAttributes.position,je=!!$.morphAttributes.normal,St=!!$.morphAttributes.color,ut=pn;k.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(ut=y.toneMapping);let rt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Ft=rt!==void 0?rt.length:0,me=W.get(k),Bt=T.state.lights;if(qe===!0&&(at===!0||R!==K)){let lt=R===K&&k.id===X;we.setState(k,R,lt)}let Ye=!1;k.version===me.__version?(me.needsLights&&me.lightsStateVersion!==Bt.state.version||me.outputColorSpace!==de||z.isBatchedMesh&&me.batching===!1||!z.isBatchedMesh&&me.batching===!0||z.isBatchedMesh&&me.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&me.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&me.instancing===!1||!z.isInstancedMesh&&me.instancing===!0||z.isSkinnedMesh&&me.skinning===!1||!z.isSkinnedMesh&&me.skinning===!0||z.isInstancedMesh&&me.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&me.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&me.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&me.instancingMorph===!1&&z.morphTexture!==null||me.envMap!==be||k.fog===!0&&me.fog!==he||me.numClippingPlanes!==void 0&&(me.numClippingPlanes!==we.numPlanes||me.numIntersection!==we.numIntersection)||me.vertexAlphas!==Fe||me.vertexTangents!==ke||me.morphTargets!==Ee||me.morphNormals!==je||me.morphColors!==St||me.toneMapping!==ut||me.morphTargetsCount!==Ft||!!me.lightProbeGrid!=T.state.lightProbeGridArray.length>0)&&(Ye=!0):(Ye=!0,me.__version=k.version);let nn=me.currentProgram;Ye===!0&&(nn=si(k,U,z),D&&k.isNodeMaterial&&D.onUpdateProgram(k,nn,me));let Tn=!1,Wn=!1,Ur=!1,tt=nn.getUniforms(),vt=me.uniforms;if(b.useProgram(nn.program)&&(Tn=!0,Wn=!0,Ur=!0),k.id!==X&&(X=k.id,Wn=!0),me.needsLights){let lt=e0(T.state.lightProbeGridArray,z);me.lightProbeGrid!==lt&&(me.lightProbeGrid=lt,Wn=!0)}if(Tn||K!==R){b.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),tt.setValue(O,"projectionMatrix",R.projectionMatrix),tt.setValue(O,"viewMatrix",R.matrixWorldInverse);let $n=tt.map.cameraPosition;$n!==void 0&&$n.setValue(O,ht.setFromMatrixPosition(R.matrixWorld)),C.logarithmicDepthBuffer&&tt.setValue(O,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&tt.setValue(O,"isOrthographic",R.isOrthographicCamera===!0),K!==R&&(K=R,Wn=!0,Ur=!0)}if(me.needsLights&&(Bt.state.sunShadowMap.length>0&&tt.setValue(O,"sunShadowMap",Bt.state.sunShadowMap,Y),Bt.state.directionalShadowMap.length>0&&tt.setValue(O,"directionalShadowMap",Bt.state.directionalShadowMap,Y),Bt.state.spotShadowMap.length>0&&tt.setValue(O,"spotShadowMap",Bt.state.spotShadowMap,Y),Bt.state.pointShadowMap.length>0&&tt.setValue(O,"pointShadowMap",Bt.state.pointShadowMap,Y)),z.isSkinnedMesh){tt.setOptional(O,z,"bindMatrix"),tt.setOptional(O,z,"bindMatrixInverse");let lt=z.skeleton;lt&&(lt.boneTexture===null&&lt.computeBoneTexture(),tt.setValue(O,"boneTexture",lt.boneTexture,Y))}z.isBatchedMesh&&(tt.setOptional(O,z,"batchingTexture"),tt.setValue(O,"batchingTexture",z._matricesTexture,Y),tt.setOptional(O,z,"batchingIdTexture"),tt.setValue(O,"batchingIdTexture",z._indirectTexture,Y),tt.setOptional(O,z,"batchingColorTexture"),z._colorsTexture!==null&&tt.setValue(O,"batchingColorTexture",z._colorsTexture,Y));let Xn=$.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&F.update(z,$,nn),(Wn||me.receiveShadow!==z.receiveShadow)&&(me.receiveShadow=z.receiveShadow,tt.setValue(O,"receiveShadow",z.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&U.environment!==null&&(vt.envMapIntensity.value=U.environmentIntensity),vt.dfgLUT!==void 0&&(vt.dfgLUT.value=jx()),Wn){if(tt.setValue(O,"toneMappingExposure",y.toneMappingExposure),me.needsLights&&n0(vt,Ur),he&&k.fog===!0&&Te.refreshFogUniforms(vt,he),Te.refreshMaterialUniforms(vt,k,te,q,T.state.transmissionRenderTarget[R.id]),me.needsLights&&me.lightProbeGrid){let lt=me.lightProbeGrid;vt.probesSH.value=lt.texture,vt.probesMin.value.copy(lt.boundingBox.min),vt.probesMax.value.copy(lt.boundingBox.max),vt.probesResolution.value.copy(lt.resolution)}jr.upload(O,Jc(me),vt,Y)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(jr.upload(O,Jc(me),vt,Y),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&tt.setValue(O,"center",z.center),tt.setValue(O,"modelViewMatrix",z.modelViewMatrix),tt.setValue(O,"normalMatrix",z.normalMatrix),tt.setValue(O,"modelMatrix",z.matrixWorld),k.uniformsGroups!==void 0){let lt=k.uniformsGroups;for(let $n=0,Nr=lt.length;$n<Nr;$n++){let nf=lt[$n];ne.update(nf,nn),ne.bind(nf,nn)}}return nn}function n0(R,U){R.ambientLightColor.needsUpdate=U,R.lightProbe.needsUpdate=U,R.sunLights.needsUpdate=U,R.sunLightShadows.needsUpdate=U,R.directionalLights.needsUpdate=U,R.directionalLightShadows.needsUpdate=U,R.pointLights.needsUpdate=U,R.pointLightShadows.needsUpdate=U,R.spotLights.needsUpdate=U,R.spotLightShadows.needsUpdate=U,R.rectAreaLights.needsUpdate=U,R.hemisphereLights.needsUpdate=U}function r0(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(R,U,$){let k=W.get(R);k.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),W.get(R.texture).__webglTexture=U,W.get(R.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:$,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,U){let $=W.get(R);$.__webglFramebuffer=U,$.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(R,U=0,$=0){V=R,B=U,I=$;let k=null,z=!1,he=!1;if(R){let de=W.get(R);if(de.__useDefaultFramebuffer!==void 0){b.bindFramebuffer(O.FRAMEBUFFER,de.__webglFramebuffer),Q.copy(R.viewport),ge.copy(R.scissor),xe=R.scissorTest,b.viewport(Q),b.scissor(ge),b.setScissorTest(xe),X=-1;return}else if(de.__webglFramebuffer===void 0)Y.setupRenderTarget(R);else if(de.__hasExternalTextures)Y.rebindTextures(R,W.get(R.texture).__webglTexture,W.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Fe=R.depthTexture;if(de.__boundDepthTexture!==Fe){if(Fe!==null&&W.has(Fe)&&(R.width!==Fe.image.width||R.height!==Fe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Y.setupDepthRenderbuffer(R)}}let Se=R.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(he=!0);let be=W.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(be[U])?k=be[U][$]:k=be[U],z=!0):R.samples>0&&Y.useMultisampledRTT(R)===!1?k=W.get(R).__webglMultisampledFramebuffer:Array.isArray(be)?k=be[$]:k=be,Q.copy(R.viewport),ge.copy(R.scissor),xe=R.scissorTest}else Q.copy(fe).multiplyScalar(te).floor(),ge.copy(Be).multiplyScalar(te).floor(),xe=Tt;if($!==0&&(k=N),b.bindFramebuffer(O.FRAMEBUFFER,k)&&b.drawBuffers(R,k),b.viewport(Q),b.scissor(ge),b.setScissorTest(xe),z){let de=W.get(R.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,de.__webglTexture,$)}else if(he){let de=U;for(let Se=0;Se<R.textures.length;Se++){let be=W.get(R.textures[Se]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Se,be.__webglTexture,$,de)}}else if(R!==null&&$!==0){let de=W.get(R.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,de.__webglTexture,$)}X=-1};function tf(R){let U=W.get(R);return(U.__readFormat!==R.format||U.__readType!==R.type)&&(U.__readFormat=R.format,U.__readType=R.type,U.__formatReadable=C.textureFormatReadable(R.format),U.__typeReadable=C.textureTypeReadable(R.type)),U}this.readRenderTargetPixels=function(R,U,$,k,z,he,_e,de=0){if(!(R&&R.isWebGLRenderTarget)){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=W.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&_e!==void 0&&(Se=Se[_e]),Se){b.bindFramebuffer(O.FRAMEBUFFER,Se);try{let be=R.textures[de],Fe=be.format,ke=be.type;R.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+de);let Ee=tf(be);if(Ee.__formatReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ee.__typeReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=R.width-k&&$>=0&&$<=R.height-z&&O.readPixels(U,$,k,z,le.convert(Fe),le.convert(ke),he)}finally{let be=V!==null?W.get(V).__webglFramebuffer:null;b.bindFramebuffer(O.FRAMEBUFFER,be)}}},this.readRenderTargetPixelsAsync=async function(R,U,$,k,z,he,_e,de=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=W.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&_e!==void 0&&(Se=Se[_e]),Se)if(U>=0&&U<=R.width-k&&$>=0&&$<=R.height-z){b.bindFramebuffer(O.FRAMEBUFFER,Se);let be=R.textures[de],Fe=be.format,ke=be.type;R.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+de);let Ee=tf(be);if(Ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,je),O.bufferData(O.PIXEL_PACK_BUFFER,he.byteLength,O.STREAM_READ),O.readPixels(U,$,k,z,le.convert(Fe),le.convert(ke),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let St=V!==null?W.get(V).__webglFramebuffer:null;b.bindFramebuffer(O.FRAMEBUFFER,St);let ut=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Eu(O,ut,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,je),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,he),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(je),O.deleteSync(ut),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,U=null,$=0){let k=Math.pow(2,-$),z=Math.floor(R.image.width*k),he=Math.floor(R.image.height*k),_e=U!==null?U.x:0,de=U!==null?U.y:0;Y.setTexture2D(R,0),O.copyTexSubImage2D(O.TEXTURE_2D,$,0,0,_e,de,z,he),b.unbindTexture()},this.copyTextureToTexture=function(R,U,$=null,k=null,z=0,he=0){let _e,de,Se,be,Fe,ke,Ee,je,St,ut=R.isCompressedTexture?R.mipmaps[he]:R.image;if($!==null)_e=$.max.x-$.min.x,de=$.max.y-$.min.y,Se=$.isBox3?$.max.z-$.min.z:1,be=$.min.x,Fe=$.min.y,ke=$.isBox3?$.min.z:0;else{let vt=Math.pow(2,-z);_e=Math.floor(ut.width*vt),de=Math.floor(ut.height*vt),R.isDataArrayTexture?Se=ut.depth:R.isData3DTexture?Se=Math.floor(ut.depth*vt):Se=1,be=0,Fe=0,ke=0}k!==null?(Ee=k.x,je=k.y,St=k.z):(Ee=0,je=0,St=0);let rt=le.convert(U.format),Ft=le.convert(U.type),me;U.isData3DTexture?(Y.setTexture3D(U,0),me=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Y.setTexture2DArray(U,0),me=O.TEXTURE_2D_ARRAY):(Y.setTexture2D(U,0),me=O.TEXTURE_2D),b.activeTexture(O.TEXTURE0),b.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),b.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),b.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);let Bt=b.getParameter(O.UNPACK_ROW_LENGTH),Ye=b.getParameter(O.UNPACK_IMAGE_HEIGHT),nn=b.getParameter(O.UNPACK_SKIP_PIXELS),Tn=b.getParameter(O.UNPACK_SKIP_ROWS),Wn=b.getParameter(O.UNPACK_SKIP_IMAGES);b.pixelStorei(O.UNPACK_ROW_LENGTH,ut.width),b.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ut.height),b.pixelStorei(O.UNPACK_SKIP_PIXELS,be),b.pixelStorei(O.UNPACK_SKIP_ROWS,Fe),b.pixelStorei(O.UNPACK_SKIP_IMAGES,ke);let Ur=R.isDataArrayTexture||R.isData3DTexture,tt=U.isDataArrayTexture||U.isData3DTexture;if(R.isDepthTexture){let vt=W.get(R),Xn=W.get(U),lt=W.get(vt.__renderTarget),$n=W.get(Xn.__renderTarget);b.bindFramebuffer(O.READ_FRAMEBUFFER,lt.__webglFramebuffer),b.bindFramebuffer(O.DRAW_FRAMEBUFFER,$n.__webglFramebuffer);for(let Nr=0;Nr<Se;Nr++)Ur&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,W.get(R).__webglTexture,z,ke+Nr),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,W.get(U).__webglTexture,he,St+Nr)),O.blitFramebuffer(be,Fe,_e,de,Ee,je,_e,de,O.DEPTH_BUFFER_BIT,O.NEAREST);b.bindFramebuffer(O.READ_FRAMEBUFFER,null),b.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(z!==0||R.isRenderTargetTexture||W.has(R)){let vt=W.get(R),Xn=W.get(U);b.bindFramebuffer(O.READ_FRAMEBUFFER,L),b.bindFramebuffer(O.DRAW_FRAMEBUFFER,H);for(let lt=0;lt<Se;lt++)Ur?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,vt.__webglTexture,z,ke+lt):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,vt.__webglTexture,z),tt?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Xn.__webglTexture,he,St+lt):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Xn.__webglTexture,he),z!==0?O.blitFramebuffer(be,Fe,_e,de,Ee,je,_e,de,O.COLOR_BUFFER_BIT,O.NEAREST):tt?O.copyTexSubImage3D(me,he,Ee,je,St+lt,be,Fe,_e,de):O.copyTexSubImage2D(me,he,Ee,je,be,Fe,_e,de);b.bindFramebuffer(O.READ_FRAMEBUFFER,null),b.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else tt?R.isDataTexture||R.isData3DTexture?O.texSubImage3D(me,he,Ee,je,St,_e,de,Se,rt,Ft,ut.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(me,he,Ee,je,St,_e,de,Se,rt,ut.data):O.texSubImage3D(me,he,Ee,je,St,_e,de,Se,rt,Ft,ut):R.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,he,Ee,je,_e,de,rt,Ft,ut.data):R.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,he,Ee,je,ut.width,ut.height,rt,ut.data):O.texSubImage2D(O.TEXTURE_2D,he,Ee,je,_e,de,rt,Ft,ut);b.pixelStorei(O.UNPACK_ROW_LENGTH,Bt),b.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ye),b.pixelStorei(O.UNPACK_SKIP_PIXELS,nn),b.pixelStorei(O.UNPACK_SKIP_ROWS,Tn),b.pixelStorei(O.UNPACK_SKIP_IMAGES,Wn),he===0&&U.generateMipmaps&&O.generateMipmap(me),b.unbindTexture()},this.initRenderTarget=function(R){W.get(R).__webglFramebuffer===void 0&&Y.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Y.setTextureCube(R,0):R.isData3DTexture?Y.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Y.setTexture2DArray(R,0):Y.setTexture2D(R,0),b.unbindTexture()},this.resetState=function(){B=0,I=0,V=null,b.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Os}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;let t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(n),t.unpackColorSpace=pt._getUnpackColorSpace()}};var Qx=120,Jx=.6,wd=e=>{let n=Li(mt.fog);return Li(e).map((t,r)=>t/n[r])},gl=e=>`vec3(${e.map(n=>n.toFixed(4)).join(", ")})`,eS=wd(mt.hazeSun),tS=wd(mt.hazeShade),bd=e=>Li(e).map(n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4),nS=bd(mt.hazeLand).map((e,n)=>e/bd(mt.fog)[n]),rS=zu-1,ml=Object.freeze({from:1800,to:3800,by:.65});var Ad=`
vec3 hazeTint( vec3 fogCol, vec3 dir ) {
  float toSun = dot( dir, hazeSunDir ) * 0.5 + 0.5;
  return fogCol * mix( ${gl(tS)}, ${gl(eS)}, toSun * toSun );
}
`,Rd="uniform vec3 hazeSunDir;",oS=`
#ifdef USE_FOG
  varying float vFogDepth;
  varying vec3 vFogRay;
#endif
`,iS=`
#ifdef USE_FOG
  vFogDepth = - mvPosition.z;
  // From the camera to here, in world directions (the view's rotation undone).
  vFogRay = ( vec4( mvPosition.xyz, 0.0 ) * viewMatrix ).xyz;
#endif
`;function aS(){return`
#ifdef USE_FOG
  uniform vec3 fogColor;
  varying float vFogDepth;
  varying vec3 vFogRay;
  #ifdef FOG_EXP2
    uniform float fogDensity;
  #else
    uniform float fogNear;
    uniform float fogFar;
  #endif
  ${Rd}
  ${Ad}
#endif
`}var sS=`
#ifdef USE_FOG
  #ifdef FOG_EXP2
    float hazeDensity = fogDensity;
  #else
    float hazeDensity = fogNear;
    #ifdef READABLE
      hazeDensity = min( hazeDensity, fogFar );
    #endif
  #endif
  float hazeDist = length( vFogRay );
  vec3 hazeDir = vFogRay / max( hazeDist, 1e-3 );
  float hazeY = max( 0.0, cameraPosition.y + 0.5 * vFogRay.y );
  float hazeThin = 1.0 - ${Jx.toFixed(3)} * ( 1.0 - exp2( - hazeY / ${Qx.toFixed(1)} ) );
  float hazeD = hazeDensity * hazeThin * hazeDist;
  float fogFactor = 1.0 - exp( - hazeD * hazeD );
  // (The land's own haze colour, gone as the day turns misty: hazeLand.)
  #ifdef FOG_EXP2
    float hazeMist = 0.0;
  #else
    float hazeMist = clamp( ( fogNear / max( fogFar, 1e-9 ) - 1.0 ) / ${rS.toFixed(3)}, 0.0, 1.0 );
  #endif
  float hazeBack = max( hazeMist, ${ml.by.toFixed(3)} * smoothstep( ${ml.from.toFixed(1)}, ${ml.to.toFixed(1)}, hazeDist ) );
  // (Water that mirrors the sky - the sea - takes the sky's: HAZE_SKY.)
  #ifdef HAZE_SKY
    hazeBack = 1.0;
  #endif
  vec3 hazeOnLand = hazeTint( fogColor, hazeDir ) * mix( ${gl(nS)}, vec3( 1.0 ), hazeBack );
  gl_FragColor.rgb = mix( gl_FragColor.rgb, hazeOnLand, fogFactor );
#endif
`,Hi=null;function sR(e){if(!Hi){Hi=e.clone().normalize(),Le.fog_pars_vertex=oS,Le.fog_vertex=iS,Le.fog_pars_fragment=aS(),Le.fog_fragment=sS;for(let n of[...Object.values(sn??{}).map(t=>t?.uniforms),ce?.fog])n?.fogColor&&(n.hazeSunDir={value:Hi.clone()})}}var lR=()=>Hi;function cR(){return`${Rd}
${Ad}`}var fR=e=>({value:e.clone().normalize()}),uR=.5,No=1,_l=new Set;function dR(e){No=e;for(let n of _l){let t=n.deref();t?t.setHaze(t.times,t.readable):_l.delete(n)}}var Td=class e extends Gs{constructor(n,t){super(n,t*No,t*No),this.isHazeFog=!0,this.fair=t,this.times=1,this.readable=1,_l.add(new WeakRef(this))}setHaze(n,t=1){this.times=n,this.readable=t,this.near=this.fair*n*No,this.far=this.fair*Math.min(n,t)*No}get density(){return this.near}clone(){return new e(this.color,this.fair)}};var ln=["standard","medium","high","ultra"],Ht={standard:"Very low",medium:"Low",high:"Standard",ultra:"Medium"},lS={standard:"Standard",medium:"Medium",high:"High",ultra:"Ultra"};function pR(e,n){let t=e?.setting??e?.level;return n||!ln.includes(t)?"":`The graphics settings have new names - your ${lS[t]} is now called ${Ht[t]}, the same picture. Very low, Low, Standard and Medium today; a new High and Ultra come later.`}var cS="medium",vl=ln.at(-1),xr=e=>ln.indexOf(e),eo=(e,n)=>xr(e)>xr(n),Jr=e=>ln.includes(e);function Zn(e={}){let n=e&&typeof e=="object"?e:{},t=n.level==="standard"?"standard":n.level===void 0?null:"medium",r=Jr(n.highest)?n.highest:vl,o=Jr(n.setting)?n.setting:t??cS;return eo(o,r)&&(o=r),{setting:o,highest:r,fixed:n.fixed===!0||n.valve===!1}}function Fo(e,{setting:n,highest:t,fixed:r}){let o={...e&&typeof e=="object"?e:{},setting:n,highest:t===vl?null:t,fixed:!!r};return o.level=n==="standard"?"standard":"high",o}function Oo(e,n){let t=Zn(e);return Jr(n)?Fo(e,{...t,setting:n,highest:eo(n,t.highest)?n:t.highest}):Fo(e,t)}function mR(e,n){let t=Zn(e);return Jr(n)?Fo(e,{...t,highest:n,setting:eo(t.setting,n)?n:t.setting}):Fo(e,t)}function gR(e,n){return Fo(e,{...Zn(e),fixed:!!n})}function yd(e,n=vl){let t=xr(e);return t<0||t>=xr(n)?ln[0]:ln[t+1]}function Cd(e,n){let t=o=>o.first?100:o.of==="effects"?99:o.of==="picture"?-1:xr(o.of),r=o=>o.of==="picture"||o.of==="effects"||o.of!=="standard"&&Jr(o.of)&&!eo(o.of,e);return n.filter(r).sort((o,i)=>t(i)-t(o)||o.order-i.order)}function _R({built:e,steps:n=[],shed:t=0,scale:r=1}){let o=fS({built:e,steps:n,shed:t}),i=n.slice(0,t).some(s=>s.of===o),a=`${Ht[e]??e}${o!==e?` \u2192 ${Ht[o]}`:""}${i?" (reduced)":""}`;return r<1?`${a}, picture ${Math.round(r*100)}%`:a}function fS({built:e,steps:n=[],shed:t=0}){let r=n.slice(0,t),o=e;for(;eo(o,"medium");){let i=n.filter(a=>a.of===o);if(!i.length||!i.every(a=>r.includes(a)))break;o=ln[xr(o)-1]}return o}function vR(e,n){return e.filter(t=>t.of!=="picture"&&eo(t.of,n)).length}function xR(e,n){if(!Number.isInteger(n)||n<1||n>e.length)return null;let t=e[n-1];if(t.of==="picture"||!Jr(t.of)||e.filter(i=>i.of===t.of).at(-1)!==t)return null;let o=ln[xr(t.of)-1];return o&&o!=="standard"?{upper:t.of,lower:o}:null}function SR({upper:e,lower:n}){return`The graphics keep switching between ${Ht[e]} and ${Ht[n]} on this PC. Make ${Ht[n]} the highest setting?`}function ER({built:e,fixed:n=!1,spent:t=!0,next:r="standard"}){return n?"slow picture":e==="standard"||!t?"":r==="standard"?`G for ${Ht.standard}`:`${Ht.standard} in Settings`}function MR({upper:e,lower:n}){return`Kept switching ${Ht[e]} \u2194 ${Ht[n]}: ${Ht[n]} as the highest setting would suit this PC`}var uS=1800*1e3;function Pd(e,n=null,t=Date.now(),r=""){let o=e??{},i="",a=new URLSearchParams(r).get("graphics");if(ln.includes(a))o=Oo(o,a),i=`Started on ${Ht[a]} graphics - G changes it`;else{let l=Zn(o),c=n&&typeof n=="object"&&n.setting===l.setting&&Number.isFinite(n.at)&&t-n.at>=0&&t-n.at<uS,f=ln[ln.indexOf(l.setting)-1];c&&f&&(o={...Oo(o,f),highest:o?.highest??null},i=`${Ht[l.setting]} didn't finish starting last time on this PC - started on ${Ht[f]}. G to try ${Ht[l.setting]} again`)}let s=Zn(o).setting;return{graphics:o,setting:s,changed:o!==e,note:{setting:s,at:t},message:i}}var Ho=Pd(Vt("graphics",{}),Vt("startGuard",null),Date.now(),typeof location>"u"?"":location.search);Ho.changed&&Mo("graphics",Ho.graphics);Mo("startGuard",Ho.note);if(typeof location<"u"&&/[?&]graphics=/.test(location.search)){let e=new URL(location.href);e.searchParams.delete("graphics"),history.replaceState(history.state,"",e)}var CR=Ho.message;function PR(){Mo("startGuard",null)}var ft=Ho.setting,Pe=ft!=="standard",Rt=ft==="high"||ft==="ultra",yt=ft==="ultra",It=typeof window<"u"&&!!window.pocket;function dS(){return Zn(Vt("graphics",{}))}function LR(){let e=dS();return yd(e.setting,e.highest)}function DR(e){Mo("graphics",Oo(Vt("graphics",{}),e)),location.reload()}var Bi={ultra:300,high:300,medium:220,standard:150,least:100},Bo={camera:{ultra:80,high:70,medium:55,standard:50},close:50,give:8},Dd=20,hS=.6;function Id(e,n=hS){return Object.fromEntries(Object.entries(e).map(([t,r])=>[t,typeof r=="number"?Math.round(r*n):r]))}var xl={ultra:120,high:45},pS=10,Ud={ultra:120,high:140},Nd={ultra:40,high:36},Fd={ultra:!0},Od={ultra:!0,high:!0},Ld={bin:25,band:12};function mS(e,n,{bin:t=Ld.bin,band:r=Ld.band}={}){let o=new Uint8Array(e.length);if(!n?.length||!e.length)return o;let i=e.map(([l,c])=>{let f={d:1/0,s:0,side:1},u=0;for(let d=0;d<Math.max(1,n.length-1);d++){let[h,g]=n[d],[S,p]=n[d+1]??n[d],m=S-h,x=p-g,E=Math.hypot(m,x),_=E>0?Math.max(0,Math.min(1,((l-h)*m+(c-g)*x)/(E*E))):0,M=h+m*_,T=g+x*_,A=Math.hypot(l-M,c-T);A<f.d&&(f={d:A,s:u+E*_,side:m*(c-g)-x*(l-h)>=0?1:-1}),u+=E}return f}),a=new Map,s=(l,c)=>`${l}:${c}`;for(let l of i){let c=s(l.side,Math.floor(l.s/t));a.set(c,Math.min(a.get(c)??1/0,l.d))}return i.forEach((l,c)=>{let f=Math.floor(l.s/t),u=1/0;for(let d of[f-1,f,f+1])u=Math.min(u,a.get(s(l.side,d))??1/0);l.d<=u+r&&(o[c]=1)}),o}var gS=19;function Hd(e,[n,t],r,{distance:o=xl.high,give:i=pS,front:a=null,frontDistance:s=0,max:l=1/0,always:c=null,ahead:f=null,behind:u=gS}={}){let d=f?.dir?Math.hypot(f.dir[0],f.dir[1]):0,[h,g]=d>1e-6?[f.dir[0]/d,f.dir[1]/d]:[0,0],S=[],p=e.length/2,m=new Uint8Array(p),x=[];for(let E=0;E<p;E++){if(c?.[E]){m[E]=1;continue}let _=Math.hypot(e[E*2]-n,e[E*2+1]-t),M=r[E]===1;if(d>1e-6){let v=(e[E*2]-n)*h+(e[E*2+1]-t)*g;if(M?v<-u-i/2:v<-u+i/2)continue}let T=a?.[E]?Math.max(o,s):o;T>0&&(M?_<=T+i/2:_<T-i/2)&&(m[E]=1,T>o&&!(M?_<=o+i/2:_<o-i/2)&&x.push([_,E]))}if(x.length>l){x.sort((E,_)=>E[0]-_[0]);for(let[,E]of x.slice(Math.max(0,l)))m[E]=0}for(let E=0;E<p;E++)r[E]===1!=(m[E]===1)&&(r[E]=m[E],S.push(E));return S}function Sl(e,{far:n=!1,close:t=!1,boughs:r=!0}={},{nearOnly:o=!1,plain:i=!1,worn:a=!1}={}){return e==="far"?n:n?!1:e==="limbs"||e==="cardsClose"||e==="core"?t:i?!t&&!r:a?e==="cards"?!t&&r:t||r:e==="cards"||o?!t:!0}var Cn={on:{high:!0},sides:6,toward:1,spread:60,reach:3,least:14,cover:.8,near:40,give:10};function Bd(e,{facing:n=null,sides:t=Cn.sides,toward:r=Cn.toward,spread:o=Cn.spread,reach:i=Cn.reach,least:a=Cn.least,cover:s=Cn.cover}={}){let l=e.length/4,c=new Uint8Array(l),f=a;for(let x=0;x<l;x++)f=Math.max(f,e[x*4+3]*i);let u=f,d=new Map,h=(x,E)=>x*73856093+E*19349663;for(let x=0;x<l;x++){let E=h(Math.floor(e[x*4]/u),Math.floor(e[x*4+1]/u));d.has(E)?d.get(E).push(x):d.set(E,[x])}let g=n?.length?n:null,S=o*Math.PI/180,p=g?r:t,m=g?mS(Array.from({length:l},(x,E)=>[e[E*4],e[E*4+1]]),g):null;for(let x=0;x<l;x++){if(m?.[x])continue;let[E,_,M,T]=[e[x*4],e[x*4+1],e[x*4+2],e[x*4+3]],A=Math.max(a,T*i),v=g?_S(E,_,g):null,w=v?Math.atan2(v[1]-_,v[0]-E):0;if(v&&Math.hypot(v[0]-E,v[1]-_)<1e-6)continue;let y=new Uint8Array(p),P=0,D=Math.floor(E/u),N=Math.floor(_/u);for(let L=D-1;L<=D+1&&P<p;L++)for(let H=N-1;H<=N+1&&P<p;H++)for(let B of d.get(h(L,H))??[]){if(B===x||e[B*4+2]<M*s)continue;let I=e[B*4]-E,V=e[B*4+1]-_,X=Math.hypot(I,V);if(X>A||X===0)continue;let K;if(g){let Q=Math.atan2(Math.sin(Math.atan2(V,I)-w),Math.cos(Math.atan2(V,I)-w));if(Math.abs(Q)>S)continue;K=Math.min(p-1,Math.floor((Q+S)/(2*S)*p))}else K=Math.floor((Math.atan2(V,I)+Math.PI)/(Math.PI*2)*t)%t;y[K]||(y[K]=1,P++)}P===p&&(c[x]=1)}return c}function _S(e,n,t){let r=null,o=1/0;for(let i=0;i<t.length;i++){let[a,s]=t[i],[l,c]=t[i+1]??t[i],f=l-a,u=c-s,d=f*f+u*u,h=d>0?Math.max(0,Math.min(1,((e-a)*f+(n-s)*u)/d)):0,g=a+f*h,S=s+u*h,p=(e-g)**2+(n-S)**2;p<o&&([r,o]=[[g,S],p])}return r}function Gd(e,n,t,r,{near:o=Cn.near,give:i=Cn.give}={}){let a=[];n=(n??[]).filter(l=>l?.length);let s=e.length/2;for(let l=0;l<s;l++){if(!t[l])continue;let c=1/0;for(let d of n)c=Math.min(c,kd(e[l*2],e[l*2+1],d));let f=r[l]===1,u=f?c<=o+i/2:c<o-i/2;u!==f&&(r[l]=u?1:0,a.push(l))}return a}function kd(e,n,t){let r=1/0;for(let o=0;o<t.length;o++){let[i,a]=t[o],s=t[o+1],l;if(!s)l=(e-i)**2+(n-a)**2;else{let[c,f]=s,u=c-i,d=f-a,h=u*u+d*d,g=h>0?Math.max(0,Math.min(1,((e-i)*u+(n-a)*d)/h)):0;l=(e-i-u*g)**2+(n-a-d*g)**2}l<r&&(r=l)}return Math.sqrt(r)}function El(e,n,t,{distance:r=Bi.medium,hysteresis:o=Dd,never:i=null,shrubs:a=null,only:s=null}={}){let l=[];if(n=(n??[]).filter(h=>h?.length),!n.length)return l;let c=r+o/2,f=r-o/2,u=e.length/2,d=n[0][0];for(let h=0;h<u;h++){let g=t[h]===1,S=!1;if(a?.flags[h])S=zd(e,h,d[0],d[1],g,a,r);else{if(s==="shrubs")continue;if(!i?.[h]){let p=1/0;for(let m of n)p=Math.min(p,kd(e[h*2],e[h*2+1],m));S=g?p>=f:p>c}}S!==g&&(t[h]=S?1:0,l.push(h))}return l}function zd(e,n,t,r,o,i,a){return Math.hypot(e[n*2]-t,e[n*2+1]-r)>Math.min(i.front?.[n]?i.camera:i.close,a)+(o?-1:1)*(Bo.give/2)}function Vd(e,n,t,r,o,i=1/0){let a=e.length/2;for(let s=0;s<a;s++)if(o.flags[s]&&zd(e,s,t,r,n[s]===1,o,i)!==(n[s]===1))return!0;return!1}function Wd(e,n,t,r,{distance:o=Bi.medium,hysteresis:i=Dd,skip:a=null}={}){let s=o-i,l=s*s,c=e.length/2;for(let f=0;f<c;f++){if(n[f]!==1||a?.[f])continue;let u=e[f*2]-t,d=e[f*2+1]-r;if(u*u+d*d<l)return!0}return!1}function Xd({cut:e=!1,newPlan:n=!1,tooClose:t=!1}={}){return e||n||t}function Ml(e,n){return n?.length?Array.isArray(n[0]?.[0])?[[e],...n]:[[e],n]:[[e]]}var bl={bark:{full:14,fade:28,depth:.05,cracks:.55,lean:1.3},leaves:{full:45,fade:72,through:.08,behind:.05,glint:.04,shade:.4}};var to=[{id:"grade",label:"Warm colour and vignette",cost:"light",help:"A slightly warmer colour over the whole picture with a little more contrast, and the corners a touch darker, as a camera sees it."},{id:"ao",label:"Ambient occlusion",cost:"heavy",step:"ambient occlusion",heavy:!0,help:"A soft shade where things meet the ground near you - the foot of a trunk, under a bunker's lip, along a wall - so they sit in it rather than float."},{id:"fxaa",label:"Smooth edges (FXAA)",cost:"light",help:"Smooths the jagged edges the picture's own smoothing misses: leaves, grass blades, thin flag poles."},{id:"sharpen",label:"Sharper picture",cost:"light",costWhen:"with any other of the picture's effects on",help:"The picture's fine detail - grass blades, leaves, the far tree line - brought back where smoothing softens it, most on the highest setting, whose picture is built up over time. Edges that are sharp already are left alone, and so is the sky."},{id:"bloom",label:"Bloom",cost:"some",step:"bloom",heavy:!0,help:"A soft glow round only the very brightest things - sun on water, the white of the ball in sunlight. Held back: nothing else glows."},{id:"sky",label:"Detailed sky",cost:"light",help:"High, thin wisps of cloud across the sky above the cumulus, and the full number of clouds. Off: a plain sky with fewer clouds."},{id:"haze",label:"Distance haze",cost:"none",help:"The air's haze, so far hills and woods fade into the sky. Off: a clearer day, the haze only right at the edge of the world."},{id:"textures",label:"Sharp ground textures",cost:"some",costWhen:"and more of the graphics card's memory",reload:!0,notOn:["standard"],help:"Grass blades and sand grains you can see on the ground near the ball, as Standard has, on Low too. A\xB2 Golf reloads to change it."},{id:"dof",label:"Blur the far distance",cost:"some",step:"the far blur",heavy:!0,help:"The far hills and woods, beyond any green, softly out of focus, as a camera focused on the hole sees them."},{id:"shafts",label:"Sun shafts and glow",cost:"heavy",costWhen:"when the sun's in the picture",step:"sun shafts",heavy:!0,notOn:["standard","medium","high"],help:"On Medium (the highest setting): rays of sunlight streaming through the leaves and round the trunks when the sun's in the picture, and a wider, softer glow round the sun's glints on water."},{id:"focus",label:"Flyover depth of field",cost:"heavy",costWhen:"only in a hole's flyover - nothing while you play",step:"flyover depth of field",heavy:!0,notOn:["standard","medium","high"],help:"On Medium (the highest setting): in a hole's flyover the camera focuses on the ball, as a film camera's would: the ball, the trees along the hole and the green ahead stay sharp, and only the grass right by the camera and the far distance go softly out of focus. Never while you're playing a shot."},{id:"taa",label:"Smooth edges over time (TAA)",cost:"some",costWhen:"in place of FXAA's",step:"smoothing over time",notOn:["standard","medium","high"],help:"On Medium (the highest setting): each frame's drawn a fraction of a pixel to one side and blended with the last few, so leaves, flag poles and far mowing stripes are smooth and never crawl. In place of FXAA while it's on."},{id:"upscale",label:"Fewer pixels, built up over time",cost:"saves",costWhen:"with Smooth edges over time on",notOn:["standard","medium","high"],help:"On Medium (the highest setting), with Smooth edges over time: the picture drawn at two-thirds of its size each way and the full-size one built up from the last few frames, each nudged a fraction of a pixel - nearly as sharp, at under half the drawing. Off: every pixel drawn every frame."},{id:"sway",label:"Camera sway",cost:"none",help:"The camera breathes very slightly, as if held, rather than standing dead still. It never moves the aim line enough to see."},{id:"evening",label:"Late-afternoon light",cost:"none",reload:!0,help:"A lower, warmer sun on the practice greens and in the Challenges: golden light, longer shadows, a warmer sky (a round and the range take their own Time of day, picked with the sky). Off: the sun higher, in the middle of the day. A\xB2 Golf reloads to change it."},{id:"hardsun",label:"Harder sunlight",cost:"none",reload:!0,help:"The sun stronger and the sky's light softer, as on a clear day: shade gets about a fifth of the light sunlit ground does rather than over half, so trees, slopes and bunker faces stand out (less so as the sun gets low, so an evening round isn't dark). Off: the softer, flatter light the game had. A\xB2 Golf reloads to change it."},{id:"grassfield",label:"Grass all over the hole",cost:"heavy",costWhen:"and a longer wait while each hole's built",reload:!0,notOn:["standard"],help:"Tufts of longer grass all over every hole's rough and long grass, as thick far out as by the ball, see-through round the ball so you can always find it. Off: tufts only by the tee and round the green. A\xB2 Golf reloads to change it."},{id:"fineleaves",label:"Finer leaves",cost:"some",costWhen:"with trees near you, and a moment longer to start",reload:!0,notOn:["standard","medium"],help:"On Standard and Medium: the trees near you drawn with more, smaller leaves - their crowns, boughs and pine sprays - so a tree close by reads as leaves, not as cards of them. Off: fewer, larger cards, as before. A\xB2 Golf reloads to change it."},{id:"leafshare",label:"Fewer leaves on far trees",cost:"spares",costWhen:"the more trees there are down the hole",notOn:["standard","medium"],help:"On Standard and Medium: a tree well down the hole is drawn with a share of its leaves - all of them within 60 m, a third by 250 m - each a little bigger, so it's as full as ever for far fewer triangles (most on Medium, where every tree of the hole is drawn at its best). Its leaves fill in a few at a time as the camera comes to it, each from nothing: no tree is swapped for another. Off: every leaf of every tree, however far."},{id:"clock",label:"Time of day from the clock",cost:"none",reload:!0,help:"The sun where it would be at this time of day on the practice greens and in the Challenges: low and soft in the morning, high at midday, low and golden in the evening (a round and the range take their own Time of day, picked with the sky). In place of Late-afternoon light while it's on. A\xB2 Golf reloads to change it."},{id:"seasons",label:"Seasons",cost:"none",reload:!0,help:"The course in today's season: fresher, lighter greens in spring, the usual deep green in summer, golds, coppers and reds in the broadleaves in autumn, duller grass and dead brown leaves in winter. A\xB2 Golf reloads to change it."},{id:"rainground",label:"Rain on the ground",cost:"some",costWhen:"only while it rains",notOn:["standard"],help:"While it rains, drops splashing on the grass all round you, and rings spreading on the puddles. (Ponds ring in the rain either way.)"},{id:"wetshine",label:"Reflections on wet ground",cost:"light",costWhen:"only after rain",reload:!0,notOn:["standard"],help:"After rain the grass and paths shine with the sky's light, most where you look along them. A\xB2 Golf reloads to change it."}],Tl=to.map(e=>e.id),NR=Object.fromEntries(to.filter(e=>e.step).map(e=>[e.id,e.step])),vS={saves:"less than nothing: it saves more than half the picture's drawing",spares:"less than nothing: it spares a third or more of the trees' leaves from being drawn",none:"next to nothing (only the colours or the light change)",light:"light, about 1 to 3% of each frame",some:"some, about 4 to 8% of each frame",heavy:"heavy, about 10 to 20% of each frame"};function FR(e,n=[]){let t=to.find(i=>i.id===e);if(!t?.cost)return"";let r=`Typical cost: ${vS[t.cost]}${t.costWhen?`, ${t.costWhen}`:""}.`,o=t.step?xS(n,t.step):null;return o?`${r} Measured here: ${o.ms} ms a frame (${Math.round(o.share*100)}%) at Medium's slowest moment (the highest setting).`:r}function xS(e,n){for(let t of Array.isArray(e)?e:[])for(let r of t?.results??[]){let o=r?.costs?.find(i=>i.name===n);if(o&&Number.isFinite(o.ms))return o}return null}var $d=Object.fromEntries(to.map(e=>[e.id,e])),Kd=typeof globalThis<"u"&&!!globalThis.pocket,SS=["textures","grassfield","fineleaves","wetshine"],wl=["default","performance"],OR={default:"Default",performance:"Performance",custom:"Your own"};function Al(e,n=Kd){return Object.fromEntries(to.map(t=>[t.id,e==="performance"?!t.heavy&&!(n&&SS.includes(t.id)):!0]))}var ES=(e,n=Kd)=>n||e==="standard"?"performance":"default";function Yd(e,n=null){let t=Tl.filter(r=>!n||qd(r,n));return wl.find(r=>t.every(o=>!!e[o]===Al(r)[o]))??"custom"}function Rl(e,n="medium"){let t=e&&typeof e=="object"?e:{},r=Al(wl.includes(t.preset)?t.preset:ES(n)),o=t.on&&typeof t.on=="object"?t.on:{},i=Object.fromEntries(Tl.map(a=>[a,typeof o[a]=="boolean"?o[a]:r[a]]));return{on:i,preset:Yd(i,n)}}var Gi=(e,n=null)=>({on:{...e},preset:Yd(e,n)});function HR(e,n,t,r){let{on:o}=Rl(e,r);return n in $d?Gi({...o,[n]:!!t},r):Gi(o,r)}function BR(e,n,t){return wl.includes(n)?Gi(Al(n),t):Gi(Rl(e,t).on,t)}function GR(e,n){return to.some(t=>t.reload&&!!e?.[t.id]!=!!n?.[t.id])}var qd=(e,n)=>!($d[e]?.notOn??[]).includes(n);function On(e,n){let{on:t}=Rl(e,n);return Object.fromEntries(Tl.map(r=>[r,t[r]&&qd(r,n)]))}var MS=["grade","ao","fxaa","bloom","dof","shafts","focus","taa"],kR=e=>MS.some(n=>e?.[n]);var Qd="cs2",Cl=2600,Pl=64;function bS(e=Pl,n=8,t=11){let r=t,o=()=>(r=r*16807%2147483647)/2147483647,i=Array.from({length:n*n},o),a=(c,f)=>i[(f+n)%n*n+(c+n)%n],s=new Uint8Array(e*e),l=c=>c*c*(3-2*c);for(let c=0;c<e;c++)for(let f=0;f<e;f++){let u=f/e*n,d=c/e*n,h=Math.floor(u),g=Math.floor(d),S=l(u-h),p=l(d-g),m=a(h,g)+(a(h+1,g)-a(h,g))*S,x=a(h,g+1)+(a(h+1,g+1)-a(h,g+1))*S;s[c*e+f]=Math.round((m+(x-m)*p)*255)}return s}function TS(){let e=new qn(bS(),Pl,Pl,gi,jt);return e.wrapS=e.wrapT=mn,e.magFilter=Et,e.minFilter=Zt,e.generateMipmaps=!0,e.needsUpdate=!0,e}var yl=ku({hard:On(Vt("effects",{}),ft).hardsun}),wS=yl.sun*Math.sin(Qs*Math.PI/180)/(yl.sun*Math.sin(Qs*Math.PI/180)+yl.sky),ki={csMap:{value:TS()},csDrift:{value:new et},csStrength:{value:0},csLo:{value:.5}},Zd=`
uniform sampler2D csMap;
uniform vec2 csDrift;
uniform float csStrength;
uniform float csLo;
`,jd=`
if ( csStrength > 0.0 ) {
  float csN = texture2D( csMap, ( csWorld.xz - csDrift ) / ${Cl.toFixed(1)} ).r;
  float csShade = smoothstep( csLo, csLo + 0.2, csN ) * min( 0.95, csStrength / ${wS.toFixed(4)} );
  reflectedLight.directDiffuse *= 1.0 - csShade;
  reflectedLight.directSpecular *= 1.0 - csShade;
}
`,Jd=new Set;function KR(e){return Jd.add(e),e}function YR(e,[n,t],r){let o=ki.csDrift.value;o.x=(o.x+n*e)%Cl,o.y=(o.y+t*e)%Cl,ki.csStrength.value=r;for(let i of Jd)i(ki)}function eh(e){return Object.assign(e.uniforms,ki),!jd&&!Zd||(e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 csWorld;`).replace("#include <project_vertex>",`#include <project_vertex>
csWorld = (vec4(mvPosition.xyz, 0.0) * viewMatrix).xyz + cameraPosition;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 csWorld;
${Zd}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
${jd}`)),e}function th(e,n=!1){return n||!(e>0)?0:Math.min(1,e/28)}var zi=[],Hn=[],jn=0;function _n(e,n,t,{of:r="medium",first:o=!1}={}){let i=zi.findIndex(a=>a.name===n);i>=0&&zi.splice(i,1),zi.push({order:e,name:n,apply:t,of:r,first:o}),Hn=Cd(ft,zi)}function AS(){return Hn.length}function JR(){return Hn.map(({name:e,of:n,order:t,first:r})=>({name:e,of:n,order:t,first:r}))}function e2(){return jn}function t2(){return Hn.slice(0,jn).map(e=>e.name)}function n2(e){for(e=Math.max(0,Math.min(AS(),e));jn<e;)Hn[jn++].apply(!0);for(;jn>e;)Hn[--jn].apply(!1)}function Ll(e){return Hn.slice(0,jn).some(n=>n.name===e)}function r2(e,n){let t=Hn.findIndex(r=>r.name===e);return t<0||t<jn?!1:(Hn[t].apply(!!n),!0)}var oh="b1",ih={bendTime:{value:0},bendDir:{value:new et(1,0)},bendStrength:{value:0},bendSpeed:{value:2},bendFlutter:{value:Pe?1:0}},no=e=>Number.isInteger(e)?`${e}.0`:`${e}`,LS=`
uniform float bendTime;
uniform vec2 bendDir;
uniform float bendStrength;
uniform float bendSpeed;
uniform float bendFlutter;
float bendHash(vec2 p) {
  return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
}
float bendWave(vec3 foot, float rate) {
  float along = dot(foot.xz, bendDir);
  float k = 6.2831853 / ${no(160)};
  float gust = 0.85 + 0.15 * sin(along * k - bendTime * k * bendSpeed);
  float swing = sin(bendTime * rate - along * 0.09 + bendHash(floor(foot.xz * 2.0)) * 6.2831853);
  return bendStrength * gust * (${no(.55)} + ${no(1-.55)} * swing);
}
`,ah=`
  #if defined( USE_BATCHING )
    mat4 bM = modelMatrix * batchingMatrix;
  #elif defined( USE_INSTANCING )
    mat4 bM = modelMatrix * instanceMatrix;
  #else
    mat4 bM = modelMatrix;
  #endif`,Vi=(e="")=>`
{
  ${ah}
  vec3 bFoot = (bM * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
  float bH = length(bM[1].xyz) * ${no(10)};
  float bY = max(0.0, (bM * vec4(transformed, 1.0)).y - bFoot.y);
  float bT = clamp(bY / bH, 0.0, 1.0);
  vec3 bPush = vec3(bendDir.x, 0.0, bendDir.y) * (bendWave(bFoot, 1.25) * ${no(.02)} * bH * bT * bT);
  ${e}
  transformed += inverse(mat3(bM)) * bPush;
}
`,DS=`
  float bF = bendHash(transformed.xz * 3.7 + transformed.y);
  bPush += vec3(sin(bendTime * 7.0 + bF * 6.2831853), 0.6 * sin(bendTime * 5.3 + bF * 12.0), cos(bendTime * 6.1 + bF * 9.0)) * (0.05 * bendStrength * bendFlutter);
`,IS=`
  float bHang = clamp(1.0 - bY / (bH * 0.6), 0.0, 1.0);
  bPush += vec3(bendDir.x, 0.0, bendDir.y) * (bendStrength * bHang * 0.35 * (0.6 + 0.4 * sin(bendTime * 1.7 + bendHash(bFoot.xz) * 6.2831853)));
`,rh=`
{
  ${ah}
  vec3 bFoot = (bM * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
  float bY = max(0.0, transformed.y) * length(bM[1].xyz);
  float bRipple = 1.0 + 0.25 * sin(bendTime * 4.3 + bendHash(bFoot.xz) * 6.2831853 + transformed.x * 3.0);
  vec3 bPush = vec3(bendDir.x, 0.0, bendDir.y) * (bendWave(bFoot, 2.1) * bRipple * ${no(.1)} * bY * bY);
  transformed += inverse(mat3(bM)) * bPush;
}
`,Dl={trunk:Vi(),crown:Vi(),cards:Vi(DS),strands:Vi(IS),tuft:rh,dressing:rh};function sh(e,n){let t=Dl[n]??"";return t&&(Object.assign(e.uniforms,ih),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
${LS}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${t}`)),e}var lh=!1;_n(4,"leaf flutter",e=>{lh=e});var ch=new Set;function l2(e){return ch.add(e),e}function c2(e){let n=ih;n.bendTime.value=e.time,n.bendDir.value.set(e.dir[0],e.dir[1]),n.bendStrength.value=th(e.gusting,e.still),n.bendSpeed.value=Math.max(2,(e.mph??0)*.447),n.bendFlutter.value=Pe&&!lh?1:0;for(let t of ch)t(n);return n}var fh={trunk:{near:2,far:5,least:.25},leaves:{near:.5,far:1.5,least:0}};var US=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];var ro=e=>Number.isInteger(e)?`${e}.0`:`${e}`;function uh(e){return`{
    float stD = length(vViewPosition);
    if (stD < ${ro(e.far)}) {
      float stT = clamp((stD - ${ro(e.near)}) / ${ro(e.far-e.near)}, 0.0, 1.0);
      float stCover = ${ro(e.least)} + ${ro(1-e.least)} * stT * stT * (3.0 - 2.0 * stT);
      const float stBayer[16] = float[16](${US.map(ro).join(", ")});
      ivec2 stP = ivec2(gl_FragCoord.xy) & 3;
      if (stCover <= (stBayer[stP.y * 4 + stP.x] + 0.5) / 16.0) discard;
    }
  }`}var NS={amount:.1,size:7,warm:[1.1,1,.6],spread:[.45,1.55],sizes:[.7,1.4]},dh="tp2",FS=new Set(["crown","cards","strands"]),vn=e=>Number.isInteger(e)?`${e}.0`:`${e}`,OS=`
  #if defined( USE_BATCHING )
    mat4 pM = modelMatrix * getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
  #elif defined( USE_INSTANCING )
    mat4 pM = modelMatrix * instanceMatrix;
  #else
    mat4 pM = modelMatrix;
  #endif`,HS="sin(p.x * k + s * 6.2832) * sin(p.y * k * 0.8 + s * 11.0) * sin(p.z * k + s * 17.0)",Wi={amount:[7.13,.37],size:[3.71,.61]};function hh(e,n){if(!FS.has(n)||!Dl[n])return e;let t=NS;return e.vertexShader=e.vertexShader.replace("#include <project_vertex>",`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
    {
      ${OS}
      vec3 pFoot = (pM * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
      float s = fract(sin(dot(floor(pFoot.xz * 4.0), vec2(12.9898, 78.233))) * 43758.5453);
      vec3 p = position;
      float pA = fract(s * ${vn(Wi.amount[0])} + ${vn(Wi.amount[1])});
      float pS = fract(s * ${vn(Wi.size[0])} + ${vn(Wi.size[1])});
      float k = ${vn(2*Math.PI/t.size)} / mix(${vn(t.sizes[0])}, ${vn(t.sizes[1])}, pS);
      float pv = ${HS};
      vColor.rgb *= vec3(1.0) + ${vn(t.amount)} * mix(${vn(t.spread[0])}, ${vn(t.spread[1])}, pA) * pv * vec3(${t.warm.map(vn).join(", ")});
    }
    #endif
    #include <project_vertex>`),e}var Go={sheen:.45,power:4,tint:[1,.97,.84],body:.12},ph=["ground","tuft","tuftnear","tuftfar","longgrass","nest"];var Xi={grain:{px:3,long:2.5,k:.9},down:{from:.3,to:.85,gap:[.72,.86,.68],k:.85,grey:.2,lift:1.08,tips:.7},thru:{reach:1.4,toSun:[1.16,1.12,.84],away:[.92,.98,.88]},roll:{wave:.3,crest:.24,trough:.08},glint:{from:.7,to:.9,pace:1.3,k:.3,calm:.45},stand:{scale:1.6,high:.7,steps:4,low:.22,reach:3,wide:.2,jitter:.4,foot:.74,tip:1.24,gone:[.4,1]}};var Il=Xi.thru,mh=e=>`vec3( ${e.map(n=>Number.isInteger(n)?n.toFixed(1):n).join(", ")} )`,gh="gl2",BS=new Set(ph),GS=e=>BS.has(e),kS={glK:{value:new J(Go.sheen,Go.power,Go.body)},glTint:{value:new J(...Go.tint)}},v2={value:new J(0,1,0)},zS=`
uniform vec3 glK;
uniform vec3 glTint;
float glGrass = 1.0;
float glAir = 0.0;
`,VS=`
#if NUM_DIR_LIGHTS > 0
if ( glK.x > 0.0 || glK.z > 0.0 ) {
  vec3 glL = directionalLights[ 0 ].direction;
  vec3 glV = normalize( vViewPosition );
  vec3 glUp = normalize( ( viewMatrix * vec4( 0.0, 1.0, 0.0, 0.0 ) ).xyz );
  float glGraze = 1.0 - max( dot( glUp, glV ), 0.0 );
  float glGlance = max( dot( reflect( -glL, glUp ), glV ), 0.0 );
  float glSheen = glK.x * pow( glGlance, glK.y ) * glGraze * glGraze;
  float glLevel = dot( glV, glL ) - dot( glV, glUp ) * dot( glL, glUp );
  float glSun = dot( reflectedLight.directDiffuse, vec3( 0.2126, 0.7152, 0.0722 ) );
  reflectedLight.directDiffuse = reflectedLight.directDiffuse * ( 1.0 + glK.z * glLevel * glGrass ) + glTint * ( glSun * glSheen * glGrass );
  if ( glAir > 0.0 ) {
    // From the air over the rough (sim/grassair.mjs; glAir, set by the
    // rough's ground and its far tufts): looked at towards the sun its
    // light comes through the blades, yellow-green; away from it, deeper.
    float glThru = clamp( -glLevel * ${Il.reach}, -1.0, 1.0 );
    reflectedLight.directDiffuse *= mix( vec3( 1.0 ), glThru > 0.0 ? ${mh(Il.toSun)} : ${mh(Il.away)}, abs( glThru ) * glAir * glGrass );
  }
}
#endif
`;function _h(e,n){return GS(n)&&(Object.assign(e.uniforms,kS),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
${zS}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
${VS}`)),e}var Xt={full:60,least:250,share:.3,fade:.06,step:2,give:1,reach:4},WS=e=>{let n=Math.min(1,Math.max(0,e));return n*n*(3-2*n)};function XS(e,n=Xt){return 1-(1-n.share)*WS((e-n.full)/Math.max(1,n.least-n.full))}function vh(e,n,t=Xt){let r=XS(Math.max(0,e-t.step-t.give),t);return Math.min(n,Math.floor((r+t.fade)*n)+2)}function xh(e){let n=e.length;if(n<=2)return Array.from({length:n},(c,f)=>f);let t=[1/0,1/0,1/0],r=[-1/0,-1/0,-1/0];for(let c of e)for(let f=0;f<3;f++)t[f]=Math.min(t[f],c[f]),r[f]=Math.max(r[f],c[f]);let o=c=>{let f=c&1023;return f=(f|f<<16)&50331903,f=(f|f<<8)&50393103,f=(f|f<<4)&51130563,f=(f|f<<2)&153391689,f},i=e.map(c=>{let f=[0,1,2].map(u=>Math.min(1023,Math.floor((c[u]-t[u])/(r[u]-t[u]||1)*1024)));return o(f[0])+o(f[1])*2+o(f[2])*4}),a=Array.from({length:n},(c,f)=>f).sort((c,f)=>i[c]-i[f]||c-f),s=0;for(;1<<s<n;)s++;let l=[];for(let c=0;c<1<<s;c++){let f=0;for(let u=0;u<s;u++)c&1<<u&&(f|=1<<s-1-u);f<n&&l.push(a[f])}return l}function Sh(e,n){let t=new Int32Array(n);for(let l=0;l<n;l++)t[l]=l;let r=l=>{for(;t[l]!==l;)t[l]=t[t[l]],l=t[l];return l},o=(l,c)=>{let f=r(l),u=r(c);f!==u&&(t[u]=f)};for(let l=0;l+2<e.length;l+=3)o(e[l],e[l+1]),o(e[l],e[l+2]);let i=new Int32Array(n).fill(-1),a=[];for(let l=0;l+2<e.length;l+=3){let c=r(e[l]);i[c]<0&&(i[c]=a.length,a.push([])),a[i[c]].push(l)}let s=new Int32Array(n);for(let l=0;l<n;l++)s[l]=i[r(l)];return{units:a.length,unitOf:s,triangles:a}}var Eh="ls1",Ul=e=>Number.isInteger(e)?`${e}.0`:`${e}`,Ki={leafEye:{value:new J},leafShareK:{value:new Dt(Xt.full,Xt.least,Xt.share,1)}},$S=`
attribute vec4 leafPart;
uniform vec3 leafEye;
uniform vec4 leafShareK;
`,KS=`
#if defined( USE_BATCHING )
if ( leafShareK.w > 0.5 ) {
  vec3 lsFoot = ( modelMatrix * batchingMatrix * vec4( 0.0, 0.0, 0.0, 1.0 ) ).xyz;
  float lsT = clamp( ( distance( lsFoot.xz, leafEye.xz ) - leafShareK.x ) / max( leafShareK.y - leafShareK.x, 1.0 ), 0.0, 1.0 );
  float lsShare = 1.0 - ( 1.0 - leafShareK.z ) * lsT * lsT * ( 3.0 - 2.0 * lsT );
  float lsRank = clamp( ( leafPart.w - lsShare ) / ${Ul(Xt.fade)}, 0.0, 1.0 );
  float lsKeep = 1.0 - lsRank * lsRank * ( 3.0 - 2.0 * lsRank );
  float lsGrow = inversesqrt( min( 1.0, lsShare + ${Ul(Xt.fade/2)} ) );
  transformed += leafPart.xyz * ( ${Ul(Xt.reach)} * ( lsGrow * lsKeep - 1.0 ) );
}
#endif
`;function Mh(e,n){return n!=="cards"||(Object.assign(e.uniforms,Ki),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
${$S}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${KS}`)),e}var $i=!0,Nl=1;function M2(e){$i!==!!e&&($i=!!e,Ki.leafShareK.value.w=$i?1:0,Nl++)}function bh(e){e?.position&&Ki.leafEye.value.copy(e.position)}function Fl(e){let n=e?.index,t=e?.attributes?.position;if(!n||!t||!n.count||e.userData.leafEnds)return e;let r=t.count,o=n.array,{units:i,unitOf:a,triangles:s}=Sh(o,r),l=new Float64Array(i*3),c=new Uint32Array(i);for(let x=0;x<r;x++){let E=a[x];E<0||(l[E*3]+=t.getX(x),l[E*3+1]+=t.getY(x),l[E*3+2]+=t.getZ(x),c[E]++)}let f=Array.from({length:i},(x,E)=>[l[E*3]/c[E],l[E*3+1]/c[E],l[E*3+2]/c[E]]),u=xh(f),d=new o.constructor(o.length),h=new Uint32Array(i+1),g=new Float32Array(i),S=0;u.forEach((x,E)=>{g[x]=E/i;for(let _ of s[x])d[S++]=o[_],d[S++]=o[_+1],d[S++]=o[_+2];h[E+1]=S}),o.set(d),n.needsUpdate=!0;let p=new Int16Array(r*4),m=x=>Math.round(Math.max(-1,Math.min(1,x))*32767);for(let x=0;x<r;x++){let E=a[x];E<0||(p[x*4]=m((t.getX(x)-f[E][0])/Xt.reach),p[x*4+1]=m((t.getY(x)-f[E][1])/Xt.reach),p[x*4+2]=m((t.getZ(x)-f[E][2])/Xt.reach),p[x*4+3]=m(g[E]))}return e.setAttribute("leafPart",new Ue(p,4,!0)),e.userData.leafEnds=h,e}function Ol(e){let n=e?.attributes?.position?.count??0;return e&&e.attributes.leafPart?.count!==n&&e.setAttribute("leafPart",new Ue(new Int16Array(n*4),4,!0)),e}function Th(e,n){if(!n.length||e.userData.leaves)return;let t=n.length,r=n.reduce((h,g)=>Math.max(h,g.id),0)+1,o=new Uint32Array(r),i=new Uint32Array(r),a=new Float32Array(t*3),s=new Uint32Array(t),l=n.map(h=>h.ends);n.forEach((h,g)=>{a.set([h.x,h.y,h.z],g*3),s[g]=h.id,o[h.id]=i[h.id]=h.ends[h.ends.length-1]});let c={trees:n,whole:o,sent:i,at:new J(1/0,0,0),stamp:0,shadow:!1,listed:!1,counted:0};e.userData.leaves=c;let f=(h,g)=>{let[S,p,m,x,E,_]=[h[0],h[2],h[4],h[6],h[8],h[10]],M=h[12]-g.x,T=h[14]-g.z;for(let A=0,v=0;A<t;A++,v+=3){let w=a[v],y=a[v+1],P=a[v+2],D=S*w+m*y+E*P+M,N=p*w+x*y+_*P+T,L=l[A];i[s[A]]=L[vh(Math.sqrt(D*D+N*N),L.length-1)]}c.counted++},u=e.onBeforeRender;e.onBeforeRender=function(h,g,S,p,m,...x){let E=this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects;if(u.call(this,h,g,S,p,m,...x),h?.isWebGPURenderer||m?.wireframe)return;E&&(c.listed=!1);let _=this._multiDrawCounts,M=this._indirectTexture?.image?.data;if(!_||!M)return;let T=$i&&!c.shadow,A=!1;if(T){let w=Ki.leafEye.value;if((c.stamp!==Nl||w.distanceToSquared(c.at)>Xt.step*Xt.step)&&(c.stamp=Nl,c.at.copy(w),f(this.matrixWorld.elements,w),A=!0),c.listed&&!A)return}else if(!c.listed)return;let v=T?i:o;for(let w=0,y=this._multiDrawCount;w<y;w++){let P=M[w];P<r&&o[P]&&(_[w]=v[P])}c.listed=T};let d=e.onBeforeShadow;e.onBeforeShadow=function(...h){c.shadow=!0;try{d.apply(this,h)}finally{c.shadow=!1}}}var Ch="/textures/",Hl=["furrowed","plates","birch","plane"],Bn=Object.fromEntries(Hl.map((e,n)=>[e,n])),Bl=["asphalt","concrete","gravel","wood","brick"],w2=Object.fromEntries(Bl.map((e,n)=>[e,n])),Ph=[191,128,128,255];function wh(){let e=new qn(new Uint8Array(Ph),1,1);return e.needsUpdate=!0,e}function Ah(e){let n=new Uint8Array(4*e);for(let r=0;r<e;r++)n.set(Ph,r*4);let t=new Kr(n,1,1,e);return t.needsUpdate=!0,t}var Pn={tGrass:{value:null},tSand:{value:null},tBark:{value:null},tBuilt:{value:null}};function Lh(e){return e.wrapS=e.wrapT=mn,e.anisotropy=Rt?16:8,e.colorSpace=gn,e.generateMipmaps=!0,e.minFilter=Zt,e.magFilter=Et,e.needsUpdate=!0,e}var Rh=!1,Gl=[];function ko(){if(Rh||(Rh=!0,Pn.tGrass.value=wh(),Pn.tSand.value=wh(),Pn.tBark.value=Ah(Hl.length),Pn.tBuilt.value=Ah(Bl.length),typeof document>"u"||typeof Image>"u"))return Pn;let e=new Ks;for(let[n,t]of It?[["grass","tGrass"]]:[["grass","tGrass"],["sand","tSand"]])Gl.push(new Promise(r=>e.load(`${Ch}${n}.png`,o=>{Pn[t].value=Lh(o),r()},void 0,()=>{console.warn(`Couldn't load the ${n} texture: the shader's own detail stays`),r()})));return yh("bark",Hl,"tBark","the trunks stay plain"),yh("built",Bl,"tBuilt","paths and walls keep their shader's own detail"),Pn}function yh(e,n,t,r){let o=n.map(a=>{let s=new Image;return s.src=`${Ch}${e}-${a}.png`,s.decode().then(()=>s)}),i=Promise.all(o).then(a=>{let s=a[0].naturalWidth,l=document.createElement("canvas");l.width=l.height=s;let c=l.getContext("2d",{willReadFrequently:!0}),f=new Uint8Array(s*s*4*a.length);a.forEach((d,h)=>{c.clearRect(0,0,s,s),c.drawImage(d,0,0,s,s),f.set(c.getImageData(0,0,s,s).data,h*s*s*4)});let u=new Kr(f,s,s,a.length);Pn[t].value=Lh(u)}).catch(()=>console.warn(`Couldn't load the ${e} textures: ${r}`));Gl.push(i)}function A2(){return Promise.all(Gl).then(()=>Object.values(Pn).map(e=>e.value).filter(Boolean))}var R2=`
  vec3 leanUv(vec3 n, vec3 viewPos, vec2 uv, vec2 lean, float k) {
    vec3 q0 = dFdx(-viewPos);
    vec3 q1 = dFdy(-viewPos);
    vec2 s0 = dFdx(uv);
    vec2 s1 = dFdy(uv);
    vec3 q1p = cross(q1, n);
    vec3 q0p = cross(n, q0);
    vec3 T = q1p * s0.x + q0p * s1.x;
    vec3 B = q1p * s0.y + q0p * s1.y;
    float det = max(dot(T, T), dot(B, B));
    float sc = det == 0.0 ? 0.0 : inversesqrt(det);
    return normalize(n + (T * lean.x + B * lean.y) * sc * k);
  }
`;var Dh=["even","rings","lush"];function C2(e=1){let n=Math.imul((e|0)^24350,2654435761)>>>0;return n=(n^n>>>15)>>>0,Dh[n%Dh.length]}var Ih={width:.8,phase:.5};var Uh="gr19",Oe=Xi,tn=$u,YS=_r.mean,Ce=e=>Number.isInteger(e)?e.toFixed(1):String(e),qS=e=>`vec3(${e.map(Ce).join(", ")})`,ZS="vec3(0.8, 0.95, 1.02)",oo={gWindDir:{value:[1,0]},gWindOff:{value:0},gWindK:{value:0},gWet:{value:0},gDry:{value:0},gRain:{value:0},gTime:{value:0},gFarRough:{value:[0,1,2,3]},gFarRoughK:{value:0}},jS={on:!0},QS=`
  uniform vec2 gWindDir;
  uniform float gWindOff;
  uniform float gWindK;
  uniform float gWet;
  uniform float gDry;
  uniform float gRain;
  uniform float gTime;
  uniform vec4 gFarRough;
  uniform float gFarRoughK;
`;function JS(e){let n=zl(e?.wet),t=zl(e?.dry)*(1-n);if(!e||e.still)return{wind:0,speed:0,dir:[1,0],wet:n,dry:t};let r=Math.max(0,e.mph??0),o=Math.min(1,Math.max(0,(r-3)/17)),i=Math.max(.6,Math.min(1.4,1+((e.gust??1)-1)*1.3)),a=Math.min(1,o*i),s=Math.max(0,e.gusting??r)*.447*.65;return{wind:a,speed:s,dir:e.dir??[1,0],wet:n,dry:t}}var zl=e=>Number.isFinite(e)?Math.min(1,Math.max(0,e)):0,kl=null;function O2(e,n){let t=kl===null?0:Math.min(.25,Math.max(0,e-kl));kl=e;let r=JS(n),o=oo;o.gWindDir.value=r.dir,o.gWindOff.value+=r.speed*t,o.gWindK.value+=(r.wind-o.gWindK.value)*Math.min(1,t*1.2),o.gWindK.value<.002&&r.wind===0&&(o.gWindK.value=0),o.gWet.value=r.wet,o.gDry.value=r.dry,o.gRain.value=jS.on?zl(n?.rain):0,o.gTime.value=e%600;for(let i of Nh)i(o);return r}var Nh=new Set;function H2(e){return Nh.add(e),e}var Fh=([e,n])=>[n,-e],Oh=`
  float gHash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }
  float gNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(gHash(i), gHash(i + vec2(1.0, 0.0)), u.x),
               mix(gHash(i + vec2(0.0, 1.0)), gHash(i + vec2(1.0, 1.0)), u.x), u.y);
  }
  float gFbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 3; i++) {
      v += a * gNoise(p);
      p *= 2.03;
      a *= 0.5;
    }
    return v;
  }
  // The rough's light and dark patches: soft-edged, irregular stretches of
  // darker, lusher grass and of paler, drier grass, a few metres to twenty
  // or so across (the size they'd be from where a player stands), with
  // clumps within them. k: how strong (0 none; the rough 1, deep rough more).
  // Used by the designed holes' grass and the mapped holes' ground alike.
  vec3 gRoughPatches(vec3 grass, vec2 w, float k) {
    float big = gFbm(w * 0.07 + 41.0);
    float clump = gNoise(w * 0.45 + 7.0);
    float drift = gNoise(w * 0.16 + 3.0);
    float wobble = (clump - 0.5) * 0.14 + (drift - 0.5) * 0.1;
    float darkP = smoothstep(0.46, 0.62, big + wobble);
    float lightP = smoothstep(0.52, 0.66, 1.0 - big + wobble);
    grass *= 1.0 - k * 0.36 * darkP;
    grass *= mix(vec3(1.0), vec3(0.93, 1.0, 1.06), k * darkP);
    grass = mix(grass, grass * vec3(1.24, 1.17, 0.92), k * lightP);
    grass *= 1.0 + k * 0.18 * (clump - 0.5);
    // Clover: small patches, a metre or two across, of a darker, bluer
    // green, in the rough's lusher stretches (from the clumps' own noise,
    // no more reads of it).
    float clover = smoothstep(0.66, 0.74, clump) * (1.0 - lightP) * smoothstep(0.45, 0.65, drift);
    grass = mix(grass, grass * ${ZS}, min(k, 1.0) * clover);
    // And broad swathes, lighter and darker over forty metres or so - the
    // lighter drier and goldier, the darker lusher and bluer, so from the
    // air the rough and long grass change shade across the hole in
    // patches, tufts and ground alike (the owner: "the grass to change in
    // shades of colour in patches and across areas").
    float swathe = gFbm(w * 0.022 + 13.0) - 0.44;
    grass *= 1.0 + k * 0.24 * swathe;
    float kk = min(k, 1.5);
    grass = mix(grass, grass * vec3(1.1, 1.04, 0.8), kk * 0.55 * smoothstep(0.02, 0.2, swathe));
    grass = mix(grass, grass * vec3(0.9, 1.0, 1.08), kk * 0.5 * smoothstep(-0.02, -0.18, swathe));
    return grass;
  }
`,eE=`
  ${QS}
  const vec3 G_STRAW = ${Lo(mt.straw)};
  const float G_WET = ${Vu.toFixed(4)};
  float gLuma(vec3 c) {
    return dot(c, vec3(0.2126, 0.7152, 0.0722));
  }
  // Straw on a firm day (gDry): patches (p, a patch value, 0 - 1) of this
  // grass turn the palette's straw at the grass's own brightness, so the
  // steps between the grasses hold. k: how much this grass takes (1 the
  // fairways and rough, 0 a green).
  vec3 gStraw(vec3 grass, float p, float k) {
    float s = gDry * k * smoothstep(0.48, 0.74, p);
    return mix(grass, G_STRAW * (gLuma(grass) / gLuma(G_STRAW)) * 1.06, s * 0.6);
  }
  // After rain (gWet): every grass alike a shade darker, by the palette's
  // one wet factor, so the steps between them hold.
  vec3 gWetGround(vec3 grass) {
    return grass * mix(1.0, G_WET, gWet);
  }

  // How a mower's line wavers: in stripes (add it to a stripe coordinate).
  float gWaver(vec2 w) {
    return (gNoise(w * 0.045) - 0.5) * 0.3;
  }

  // Two-tone mowing stripes along t (in stripes: one light and one dark
  // band to each whole number): 0 light, 1 dark, the edges e stripes soft.
  float gMowSoft(float t, float e) {
    return smoothstep(0.5 - e, 0.5 + e, abs(fract(t) - 0.5) * 2.0);
  }

  // gMowing's stripes (in GROUND), in a vertex shader too: their edges e
  // stripes soft - where the ground's are a pixel and a half (gMow) - for
  // Ultra's short grass across the hole, each clump the shade of the
  // stripe it stands in (look/groundbits.js).
  float gMowingAt(vec2 w, vec2 dir, float width, float kind, vec2 centre, float e) {
    float wv = gWaver(w);
    if (kind > 1.5) return gMowSoft(length(w - centre) / width + wv, e);
    vec2 s = w - centre;
    float a = gMowSoft(dot(s, dir) / width + wv, e);
    if (kind > 0.5) a = 0.5 * (a + gMowSoft(dot(s, vec2(-dir.y, dir.x)) / width + wv * 0.8, e));
    return a;
  }

  // A grass's own variety, at world position w: patches (how strong:
  // amount; how big: patchScale, per metre), a broad drift over a couple of
  // hundred metres so a long view down the hole isn't one flat block of
  // green, patches a few paces to a few tens of metres across (the size a
  // stretch of rough fills seen from the tee), and its hue - dry,
  // straw-coloured patches and lush, bluer ones (how much: tint).
  vec3 gGrassBase(vec3 grass, vec2 w, float amount, float patchScale, float tint) {
    float n = gFbm(w * patchScale);
    grass *= 1.0 + amount * (n - 0.5) * 2.0;
    grass *= mix(vec3(0.8, 0.86, 0.95), vec3(1.14, 1.1, 0.88), gNoise(w * 0.006 + 31.0));
    grass *= 1.0 + amount * 0.55 * (gNoise(w * 0.06 + 5.0) + 0.6 * gNoise(w * 0.17 + 9.0) - 0.8) * 1.25;
    float parched = gFbm(w * patchScale * 0.55 + 17.0);
    float dry = smoothstep(0.42, 0.78, parched);
    // A soft day: a deeper green, the drier patches greened over.
    grass = mix(grass, grass * vec3(1.1, 1.03, 0.7), dry * tint * (1.0 - 0.7 * gWet));
    float lush = gNoise(w * patchScale * 2.7 + 5.0);
    grass *= mix(vec3(1.0), vec3(0.9, 1.0, 1.06), lush * tint);
    // A firm day: straw in the same drier patches - on the fairways, tees
    // and fringes and in the rough (the grasses with some hue of their
    // own), never on a green (tint 0.2).
    return gStraw(grass, parched, smoothstep(0.3, 0.45, tint));
  }

  // The wind across long grass: soft, lighter bands - the grass bent over,
  // showing its paler side - running downwind, long across the wind and
  // wandering, at most 6% brighter, stronger in a gust, and gone beyond
  // about 300 m (world: the point's world position; k: how long the grass
  // is, 1 the rough's). None in a calm.
  vec3 gWindWaves(vec3 grass, vec2 w, vec3 world, float k) {
    if (gWindK * k <= 0.0) return grass;
    float u = dot(w, gWindDir) - gWindOff;
    float v = dot(w, vec2(-gWindDir.y, gWindDir.x));
    float b = min(1.0, smoothstep(0.5, 0.85, gNoise(vec2(u * 0.085, v * 0.022) + 23.0)) * gWindK * k);
    // (A links hole's long grass - k over 1.5 - shows them further and
    // stronger: the wind running across the dunes.)
    float reach = max(1.0, k * 0.8);
    b *= 1.0 - smoothstep(200.0 * reach, 300.0 * reach, distance(world.xz, cameraPosition.xz));
    vec3 pale = vec3(dot(grass, vec3(0.2126, 0.7152, 0.0722)));
    return mix(grass, mix(grass, pale, 0.3 + 0.08 * max(0.0, k - 1.0)) * (1.0 + 0.045 * max(1.0, k)), b);
  }
`,Hh=`
  ${eE}

  // The far rough (sim/farrough.mjs; fragment shaders only - GROUND, not
  // GROUND_COLOUR, which the long grass's vertices run): past where the 3D long grass thins,
  // the rough read as standing grass - its colours the long grass's own
  // (look/longgrass.js: a clump's foot 0.7 of the ground's colour, its tips
  // 1.15) - darker in the gaps between tufts, the tops paler and showing
  // more when looked across low, and the long grass's own wave
  // (the same sine down the wind) brightening it as it passes. k: how long
  // the grass is (gWindWaves's k: 1 the rough's).
  // (gAir: how much of the from-the-air look this spot has, for the
  // grass's light after it - look/glsl/grasslight.js glAir.)
  float gAir = 0.0;
  vec3 gFarRoughLook(vec3 grass, vec2 w, vec3 world, float k) {
    // (The finer tufts' blur worked out first: derivatives only outside a branch.)
    float fine = 1.0 - smoothstep(0.08, 0.35, fwidth(w.x * 2.6));
    // (And a pixel's size on the ground, for the grain.)
    float gPx = sqrt(max(length(dFdx(w)) * length(dFdy(w)), 1e-8));
    if (gFarRoughK <= 0.0 || k <= 0.0) return grass;
    // (By the distance from the camera, height and all: seen from the air -
    // a flyover, a drive followed up - the rough under the camera is
    // standing grass too, as the tufts on it are, not a flat carpet between
    // them.)
    float dist = distance(world, cameraPosition);
    float gFarRoughOn = smoothstep(gFarRough.x, gFarRough.y, dist) * (1.0 - smoothstep(gFarRough.z, gFarRough.w, dist));
    float a = gFarRoughOn;
    // From the air (a drive followed up, a flyover) the rough's ground is
    // drawn as grass too - its tufts and darker gaps coming in with the
    // camera's height, so where the clumps thin out it still reads as long
    // grass, not a carpet (the owner, 4 December 2026: "option 2").
    float air = smoothstep(6.0, 30.0, cameraPosition.y - world.y) * gFarRoughK * min(k, 1.5);
    // (Near the camera, inside the long grass, none of it runs.)
    if (gFarRoughOn > 0.0 || air > 0.0) {
      // Tufts and gaps: two scales of noise, the finer gone before it
      // shimmers - one pattern for both.
      float c = mix(0.5, gNoise(w * 2.6 + 13.0), fine) * 0.45 + gNoise(w * 0.9 + 41.0) * 0.55;
      grass = mix(grass, grass * mix(0.8, 1.16, smoothstep(0.34, 0.66, c)), min(1.0, air));
      if (air > 0.0) {
        // The feeling of millions of blades (sim/grassair.mjs; the owner,
        // 6 December 2026: "all three"). Looked down on, into the sward -
        // its gaps deeper, its colour fuller; looked across, the blades'
        // paler tips.
        float tAir = min(1.0, air);
        gAir = tAir;
        vec3 tE = normalize(cameraPosition - world);
        float tDown = smoothstep(${Ce(Oe.down.from)}, ${Ce(Oe.down.to)}, tE.y);
        float tGap = 1.0 - smoothstep(0.34, 0.66, c);
        grass = mix(grass, grass * mix(vec3(1.0), ${qS(Oe.down.gap)}, tGap), tDown * tAir * ${Ce(Oe.down.k)});
        // Clumps standing up towards the camera: the finer lumps given a
        // height and looked through along the eye's line, top down - each
        // drawn out away from the camera as a tuft standing there would
        // be, so the ground between the real clumps is more of them.
        vec2 tOff = tE.xz / max(tE.y, ${Ce(Oe.stand.low)}) * (${Ce(Oe.stand.high)} * min(k, 1.5));
        float tLen = length(tOff);
        tOff *= min(1.0, ${Ce(Oe.stand.reach/Oe.stand.scale)} / max(tLen, 1e-4));
        tLen = max(min(tLen, ${Ce(Oe.stand.reach/Oe.stand.scale)}), ${Ce(Oe.stand.wide)});
        vec2 tDir = length(tE.xz) > 1e-4 ? normalize(tE.xz) : vec2(1.0, 0.0);
        float tEdge = max(gPx, 0.02);
        float tUp = 0.0;
${Array.from({length:Oe.stand.steps},(e,n)=>`        {
          vec2 sId = floor((w + tOff * ${Ce(n/(Oe.stand.steps-1))}) * ${Ce(Oe.stand.scale)});
          float sH = gHash(sId + 13.0);
          vec2 sD = (sId + 0.5 + (vec2(sH, fract(sH * 57.31)) - 0.5) * ${Ce(Oe.stand.jitter)}) / ${Ce(Oe.stand.scale)} - w;
          float sS = dot(sD, tDir) / tLen;
          float sR = ${Ce(Oe.stand.wide)} * (0.45 + 0.55 * sH) * (1.0 - sS);
          tUp = max(tUp, (1.0 - smoothstep(sR - tEdge, sR, abs(sD.x * tDir.y - sD.y * tDir.x))) * smoothstep(-0.08, 0.0, sS) * step(sS, 1.0) * (0.3 + 0.7 * sS));
        }`).join(`
`)}
        float tStand = (1.0 - smoothstep(${Ce(Oe.stand.gone[0])}, ${Ce(Oe.stand.gone[1])}, gPx * ${Ce(Oe.stand.scale)})) * tAir;
        grass *= mix(1.0, mix(${Ce(Oe.stand.foot)}, ${Ce(Oe.stand.tip)}, tUp), tStand);
        grass = mix(grass, mix(grass, vec3(gLuma(grass)), ${Ce(Oe.down.grey)}) * ${Ce(Oe.down.lift)}, (1.0 - tDown) * tAir * ${Ce(Oe.down.tips)});
        // A grain: smooth lumps a few pixels across however far off, drawn
        // out one way - their size steps by doubling, each step faded into
        // the next, never so fine that they fizz as the camera moves.
        vec2 tQ = vec2(dot(w, vec2(0.8, 0.6)), dot(w, vec2(-0.6, 0.8)));
        float tLv = log2(gPx * ${Ce(Oe.grain.px)});
        float tL0 = floor(tLv);
        float tLf = tLv - tL0;
        vec2 tS = exp2(tL0) * vec2(${Ce(Oe.grain.long)}, 1.0);
        float tN0 = gNoise(tQ / tS + 7.0);
        float tN1 = gNoise(tQ / (tS * 2.0) + 7.0);
        float tG = (mix(tN0, tN1, tLf) - 0.5) / sqrt(tLf * tLf + (1.0 - tLf) * (1.0 - tLf));
        grass *= 1.0 + ${Ce(Oe.grain.k)} * tG * tAir;
        // The wind's roll across it: a paler crest, a darker trough.
        float tRoll = sin(dot(world.xz, gWindDir) * ${Ce(Oe.roll.wave)} - gWindOff * ${Ce(Oe.roll.wave)} + c * 4.0);
        grass = mix(grass, vec3(gLuma(grass)) * 1.1, ${Ce(Oe.roll.crest)} * max(tRoll, 0.0) * gWindK * tAir);
        grass *= 1.0 - ${Ce(Oe.roll.trough)} * max(-tRoll, 0.0) * gWindK * tAir;
        // And a slow glint on the brightest lumps.
        float tGl = mix(smoothstep(${Ce(Oe.glint.from)}, ${Ce(Oe.glint.to)}, tN0), smoothstep(${Ce(Oe.glint.from)}, ${Ce(Oe.glint.to)}, tN1), tLf) * (0.5 + 0.5 * sin(gTime * ${Ce(Oe.glint.pace)} + tN1 * 40.0));
        grass *= 1.0 + ${Ce(Oe.glint.k)} * tGl * tAir * (${Ce(Oe.glint.calm)} + (1.0 - ${Ce(Oe.glint.calm)}) * gWindK);
      }
      a *= gFarRoughK * min(k, 1.5);
      float top = smoothstep(0.3, 0.72, c);
      // Looked across low, the tops hide the gaps.
      vec3 toEye = normalize(cameraPosition - world);
      float graze = 1.0 - smoothstep(0.04, 0.45, toEye.y);
      top = mix(top, 1.0, graze * 0.55);
      vec3 col = grass * mix(0.78, 1.12, top);
      // The long grass's wave, down the wind, its tips' paler side.
      float wave = 0.5 + 0.5 * sin(dot(world.xz, gWindDir) * 1.7 - gWindOff * 1.7 + world.x * 0.3);
      col = mix(col, vec3(gLuma(col)) * 1.12, 0.25 * wave * gWindK * top);
      grass = mix(grass, col, a);
    }
    return grass;
  }

  // Two-tone mowing stripes along t (gMowSoft), soft-edged and blurred
  // out far away, where they'd shimmer: their edges a pixel and a half.
  float gMow(float t) {
    return gMowSoft(t, clamp(fwidth(t) * 1.5, 0.02, 0.5));
  }

  // Mowing: stripes width metres wide changing along dir (unit length),
  // wavering as a mower's line does. kind 0: one way; 1: checked, a second
  // set across the first (three shades where they cross); 2: rings round
  // centre, as a range's target greens are mown. 0 light, 1 dark.
  float gMowing(vec2 w, vec2 dir, float width, float kind, vec2 centre) {
    float wv = gWaver(w);
    if (kind > 1.5) return gMow(length(w - centre) / width + wv);
    // (Stripes start from centre too: a neighbour's from its own tee, as
    // when it's played; a played hole's tee is the origin.)
    vec2 s = w - centre;
    float a = gMow(dot(s, dir) / width + wv);
    if (kind > 0.5) a = 0.5 * (a + gMow(dot(s, vec2(-dir.y, dir.x)) / width + wv * 0.8));
    return a;
  }

  // A clean-up pass: the tone of the band a mower leaves going round the
  // edge (of a fairway, inside a green's fringe), between the two stripes.
  const float G_CLEANUP = 0.62;

  // Laid grass (sim/tufts.mjs LAID_GRASS): the rough's ground between the
  // clumps, past where its own blades are too small to draw - the blade
  // picture again, larger (blades the long grass's size, lying flat), and
  // the ground brought to the clumps' shade, so a gap in the clumps is
  // grass and never a plain patch. k: how much rough it is here. Medium
  // and High.
  vec3 gLaidGrass(vec3 grass, vec2 w, vec3 world, sampler2D detail, float scale, float k) {
    #ifdef GROUND_FINE
    float lD = distance(world, cameraPosition);
    float lK = k * smoothstep(${Ce(tn.from)}, ${Ce(tn.full)}, lD) * (1.0 - smoothstep(${Ce(tn.fadeFrom)}, ${Ce(tn.to)}, lD));
    // In patches of their own size and width: where it's read from pushed
    // about by slow waves (so here the blades are drawn larger, there
    // narrower, there turned), and a patch's shade by the same waves - no
    // lookups.
    vec2 lW = vec2(sin(w.y * ${Ce(tn.wave[0])} + 1.7 * sin(w.x * ${Ce(tn.wave[1])})), sin(w.x * ${Ce(tn.wave[2])} + 1.3 * sin(w.y * ${Ce(tn.wave[3])})));
    float lT = texture2D(detail, mat2(0.6, 0.8, -0.8, 0.6) * (w + ${Ce(tn.push)} * lW) / (scale * ${Ce(tn.scale)}) + 0.43).r;
    grass *= mix(1.0, (${Ce(tn.shade)} + ${Ce(tn.boost)} * (lT - ${Ce(YS)})) * (1.0 + ${Ce(tn.vary)} * lW.x * lW.y), lK);
    #endif
    return grass;
  }

  // Blades, fading out as they get smaller than a pixel: the blade texture
  // (tiled every scale metres) multiplied in, by strength. d: the blade
  // texture's value here; fade: how much of the blades still shows.
  // On High (GROUND_FINE) a second scale of blades, finer and turned
  // against the first, so grass close to - at address, under the putting
  // camera - stops reading as felt; inside the same fade.
  // With the blade texture (GROUND_TEX, High: look/textures.js) the
  // blades also lean, from the texture's normal map: gLean, how far across
  // world x and z, for gLeanNormal to tilt the lit normal by - so the sun
  // catches the blades rather than lighting a painted carpet.
  vec2 gLean = vec2(0.0);
  vec3 gBlades(vec3 grass, vec2 w, sampler2D detail, float scale, float strength, out float d, out float fade) {
    vec3 t1 = texture2D(detail, w / scale).rgb;
    d = t1.r;
    fade = 1.0 - smoothstep(0.02, 0.25, fwidth(w.x / scale));
    #ifdef GROUND_TEX
    // (The texture's rows run down the picture; its v runs up it.)
    gLean = vec2(t1.g * 2.0 - 1.0, 1.0 - t1.b * 2.0) * strength * fade;
    #endif
    #ifdef GROUND_FINE
    // (Not on the phone, GROUND_PHONE: too fine for its picture.)
    #ifndef GROUND_PHONE
    mat2 turn = mat2(0.8, 0.6, -0.6, 0.8);
    vec3 t2 = texture2D(detail, turn * w / (scale * 0.37) + 0.31).rgb;
    float fine = 1.0 - smoothstep(0.02, 0.25, fwidth(w.x / (scale * 0.37)));
    d = mix(d, d * t2.r * 1.35, fine);
    #ifdef GROUND_TEX
    gLean += transpose(turn) * vec2(t2.g * 2.0 - 1.0, 1.0 - t2.b * 2.0) * strength * fine * 0.6;
    #endif
    #ifdef GROUND_HERO
    // The Sharp ground textures switch (sim/effects.mjs textures): a third,
    // finer layer still, the cut grass's own blades, only in the last few
    // metres round the camera - at address, round the ball - and gone
    // before it would shimmer. Skipped where it doesn't show.
    float heroScale = scale * 0.16;
    float hero = 1.0 - smoothstep(0.03, 0.2, fwidth(w.x / heroScale));
    if (hero > 0.0) {
      mat2 turn3 = mat2(0.28, -0.96, 0.96, 0.28);
      vec3 t3 = texture2D(detail, turn3 * w / heroScale + 0.67).rgb;
      d = mix(d, d * (0.55 + t3.r * 0.75), hero * fine);
      #ifdef GROUND_TEX
      gLean += transpose(turn3) * vec2(t3.g * 2.0 - 1.0, 1.0 - t3.b * 2.0) * strength * hero * fine * 0.45;
      #endif
    }
    #endif
    #endif
    #endif
    #ifdef GROUND_TEX
    // (Leaning blades scatter the sun a little: as bright as before, on
    // average.)
    grass *= 1.0 + 0.045 * strength * fade;
    #endif
    grass *= mix(1.0, 0.45 + d * 0.75, strength * fade);
    // Past where the blades are too small to draw, the same picture
    // larger - tufts and runs of grass seven times the size, then forty -
    // so the ground keeps a grain however far off, never smooth smears of
    // colour (the owner, of a links hole from above: "far too blocky").
    // Each fades in as the one before fades out, and out before it would
    // shimmer.
    float gone = 1.0 - fade;
    if (gone > 0.0) {
      float s7 = scale * 7.0;
      float s40 = scale * 40.0;
      float midK = 1.0 - smoothstep(0.04, 0.3, fwidth(w.x / s7));
      float farK = 1.0 - smoothstep(0.04, 0.3, fwidth(w.x / s40));
      float tm = texture2D(detail, mat2(0.6, 0.8, -0.8, 0.6) * w / s7 + 0.53).r;
      float tf = texture2D(detail, mat2(0.8, -0.6, 0.6, 0.8) * w / s40 + 0.17).r;
      float macro = mix(1.0 + (tf - 0.5) * 0.55 * farK, 1.0 + (tm - 0.5) * 0.8, midK);
      grass *= mix(1.0, macro, gone * (0.5 + 0.5 * min(strength, 1.0)));
    }
    return grass;
  }

  // Daisies (cream, never white) and dandelions (yellow) in the rough,
  // close up only: a flower or none in each cell of a small grid, in
  // drifts some metres across, and gone before a flower would be under a
  // pixel. Hashes only, no noise. k: how much of the rough is here.
  vec3 gFlowers(vec3 grass, vec2 w, float k) {
    float show = k * (1.0 - smoothstep(0.006, 0.016, fwidth(w.x)));
    if (show <= 0.0) return grass;
    vec2 cell = floor(w / 0.3);
    vec2 f = fract(w / 0.3);
    float h = gHash(cell + 71.3);
    float drift = gHash(floor(w / 7.0) + 5.1);
    if (h < 1.0 - 0.3 * smoothstep(0.35, 0.85, drift)) return grass;
    vec2 at = 0.25 + 0.5 * vec2(fract(h * 37.1), fract(h * 91.7));
    float r = length(f - at) * 0.3;
    float bloom = (1.0 - smoothstep(0.012, 0.018, r)) * show;
    vec3 flower = fract(h * 13.7) < 0.55 ? ${Lo(mt.daisy)} : ${Lo(mt.dandelion)};
    // A daisy's yellow heart.
    flower = mix(flower, ${Lo(mt.dandelion)}, 1.0 - smoothstep(0.003, 0.005, r));
    return mix(grass, flower, bloom);
  }

  // Duller with distance - a third less colourful by 800 m - so the
  // playing ground is the greenest thing in view and the country beyond
  // melts into the haze rather than running on as a bright carpet.
  // (Luminance weights as written: the colours are linear.)
  vec3 gDistance(vec3 grass, vec3 world) {
    float far = smoothstep(150.0, 800.0, distance(world.xz, cameraPosition.xz));
    return mix(grass, vec3(dot(grass, vec3(0.2126, 0.7152, 0.0722))), far * 0.3);
  }
`;function Bh(e,n=.7){return`
    {
      vec3 lx = (viewMatrix * vec4(1.0, 0.0, 0.0, 0.0)).xyz;
      vec3 lz = (viewMatrix * vec4(0.0, 0.0, 1.0, 0.0)).xyz;
      lx = normalize(lx - normal * dot(normal, lx));
      lz = normalize(lz - normal * dot(normal, lz));
      normal = normalize(normal + (lx * ${e}.x + lz * ${e}.y) * ${n.toFixed(3)});
    }`}var B2="co3",G2=`
  uniform sampler2D gCountryMap;
  uniform sampler2D gCourseMap;
  uniform vec3 gCountryBox;
  vec3 gCountry(vec3 grass, vec3 world) {
    vec2 uv = (world.xz - gCountryBox.xy) * gCountryBox.z;
    vec4 c = texture2D(gCountryMap, uv);
    if (c.a <= 0.001) return grass;
    // Its colour, but keeping half the grass's own light and dark - its
    // blades and tufts - so a patch painted in a picture metres a pixel
    // never lies over the grass as a smooth smear (the owner: "far too
    // blocky").
    vec3 paint = c.rgb / c.a;
    float l = dot(paint, vec3(0.2126, 0.7152, 0.0722));
    float g = dot(grass, vec3(0.2126, 0.7152, 0.0722));
    // (Near to; the far country's fields as they were.)
    float near = 1.0 - smoothstep(150.0, 400.0, distance(world.xz, cameraPosition.xz));
    float grain = clamp(g / max(l, 1e-4), 0.5, 1.6);
    // The course's other holes' mown ground, sand and water (sim/
    // neighbours.mjs paintNeighbours's mown): the grass under them is the
    // rough's - its light and dark patches, a links hole's paler crests
    // and lusher hollows, the far rough's standing tufts - and half of
    // that came through, so from the air their fairways looked like dunes.
    // There only a faint, short grain is kept (a few per cent of the
    // grass's light and dark, close to): a hole drawn plain, as the hole
    // being played and the map have it. (No noise of its own: the near
    // rough's lookups a pixel are capped - test/noisecount.test.mjs; and
    // only where the other holes are painted at all, Medium and up:
    // GROUND_FINE.)
    float mown = 0.0;
    #ifdef GROUND_FINE
    mown = texture2D(gCourseMap, uv).r;
    #endif
    float even = 1.0 + clamp(grain - 1.0, -0.06, 0.06) * near;
    vec3 grained = mix(mix(paint, paint * grain, 0.5 * near), paint * even, mown);
    return mix(grass, grained, c.a);
  }
`;var Gh="st1";function kh(e,n){let t=fh[n];return t&&(e.fragmentShader=e.fragmentShader.replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
${uh(t)}`)),e}var zh=!1;function X2(e){zh=!!e}var tE=0;function cn(e,n,t={}){if(e.userData.twin={kind:n,options:t},zh){let r=++tE,o=Object.prototype.hasOwnProperty.call(e,"customProgramCacheKey")?e.customProgramCacheKey:null;e.customProgramCacheKey=()=>`${o?o.call(e):""}#twin${r}`}return e}var nE=`${Qd}-${oh}-${Gh}-${dh}-${gh}-${Eh}`;function Qn(e,n){if(e.userData.hooks)return e;e.userData.hooks=n;let t=e.onBeforeCompile,r=Object.prototype.hasOwnProperty.call(e,"customProgramCacheKey")?e.customProgramCacheKey:null,o=t===e.constructor.prototype.onBeforeCompile||!Object.prototype.hasOwnProperty.call(e,"onBeforeCompile");return e.onBeforeCompile=(i,a)=>{o||t.call(e,i,a),Mh(i,n),sh(i,n),hh(i,n),_h(i,n),eh(i),kh(i,e.userData.seeThrough)},e.customProgramCacheKey=()=>`${r?r.call(e):o?"":t.toString()}|${n}${e.userData.seeThrough?`+${e.userData.seeThrough}`:""}|${nE}`,o&&!e.userData.twin&&cn(e,"hooked",{kind:n}),e}var Vh=On(Vt("effects",{}),ft).seasons?Hu(new Date):null,iy=Vh,Wh=e=>e==="summer"?null:{name:e,...Bu[e]},Ln=Wh(Vh??"summer"),Xh=0;function ay({season:e="summer",upkeep:n=0}={}){Ln=Wh(e),Xh=Math.min(1,Math.max(-1,Number.isFinite(n)?n:0))}function Vl(e){return Number.isFinite(e)?e>=2?gr.share.green:e>=.75?gr.share.fairway:gr.share.rough:gr.share.rough}var io={h:0,s:0,l:0};function Wl(e,n="grass",t=1){let r=n==="grass"?Xh*t:0;if(!Ln&&!r||(e.getHSL(io),io.h<.14||io.h>.5))return e;let o=[io.h,io.s,io.l];return Ln&&(o=js(o,Ln[n])),r&&(o=js(o,(r>0?gr.dry:gr.lush).map(i=>i*Math.abs(r)))),e.setHSL(o[0],o[1],o[2])}var Xl=(e,n,t)=>Wl(new ye(e),n,t);function rE(e,n,t,r,o,i,a,s,l){if(Math.min(e,t,o)>a+l||Math.max(e,t,o)<a-l||Math.min(n,r,i)>s+l||Math.max(n,r,i)<s-l)return!1;let c=(t-e)*(s-n)-(r-n)*(a-e),f=(o-t)*(s-r)-(i-r)*(a-t),u=(e-o)*(s-i)-(n-i)*(a-o);if(c>=0&&f>=0&&u>=0||c<=0&&f<=0&&u<=0)return!0;let d=l*l;return $l(e,n,t,r,a,s)<=d||$l(t,r,o,i,a,s)<=d||$l(o,i,e,n,a,s)<=d}function $l(e,n,t,r,o,i){let a=t-e,s=r-n,l=a*a+s*s,c=l>0?Math.max(0,Math.min(1,((o-e)*a+(i-n)*s)/l)):0,f=e+a*c-o,u=n+s*c-i;return f*f+u*u}function $h(e,n,t,r=2){let o=Math.floor((n?n.length:e.length/3)/3),i=new Uint8Array(o),a=0;for(let s=0;s<o;s++){let l=(n?n[s*3]:s*3)*3,c=(n?n[s*3+1]:s*3+1)*3,f=(n?n[s*3+2]:s*3+2)*3;rE(e[l],e[l+2],e[c],e[c+2],e[f],e[f+2],t.x,t.z,r)&&(i[s]=1,a++)}return{near:i,count:a}}function Kh(e,n){let t=n.length,r=0;for(let a=0;a<t;a++)r+=n[a];let o=new Uint32Array((t-r)*3),i=new Uint32Array(r*3);for(let a=0,s=0,l=0;a<t;a++){let c=n[a]?i:o,f=n[a]?l:s;for(let u=0;u<3;u++)c[f+u]=e?e[a*3+u]:a*3+u;n[a]?l+=3:s+=3}return{far:o,near:i}}function Yh(e){let n=new Map,t=new Uint32Array(e.length);for(let r=0;r<e.length;r++){let o=n.get(e[r]);o===void 0&&(o=n.size,n.set(e[r],o)),t[r]=o}return{vertices:Uint32Array.from(n.keys()),index:t}}function Kl(e,n,t){let r=new e.constructor(t.length*n);for(let o=0;o<t.length;o++){let i=t[o]*n;for(let a=0;a<n;a++)r[o*n+a]=e[i+a]}return r}var iE="GROUND_UNCUT";function jh(e,n){return n&&n.r>0&&(e.userData.cupCut={x:n.x,z:n.z,r:n.r}),e}var qh=new WeakMap;function Zh(e){let n=qh.get(e);if(n)return n;n=new e.constructor;let t=e.userData;e.userData={};try{n.copy(e)}finally{e.userData=t}return n.userData={...t},delete n.userData.cupCut,delete n.userData.twin,n.userData.uncut=!0,n.onBeforeCompile=e.onBeforeCompile,Object.prototype.hasOwnProperty.call(e,"customProgramCacheKey")&&(n.customProgramCacheKey=e.customProgramCacheKey),n.defines={...e.defines??{},[iE]:""},t.twin&&cn(n,t.twin.kind,{...t.twin.options,uncut:!0}),t.shared||n.addEventListener("dispose",()=>e.dispose()),qh.set(e,n),n}function aE(e){let n=e.elements;return n[0]===1&&n[5]===1&&n[10]===1&&n[1]===0&&n[2]===0&&n[4]===0&&n[6]===0&&n[8]===0&&n[9]===0&&n[3]===0&&n[7]===0&&n[11]===0&&n[15]===1}function sE(e,n){let t=new Mt;for(let[r,o]of Object.entries(e.attributes))t.setAttribute(r,new Ue(Kl(o.array,o.itemSize,n.vertices),o.itemSize,o.normalized));return t.setIndex(new Ue(n.vertices.length>65535?n.index:Uint16Array.from(n.index),1)),t}function lE(e,n){if(e.index){let t=0;for(let r=0;r<n.length;r++)n[r]>t&&(t=n[r]);e.setIndex(new Ue(t>=65535?n:Uint16Array.from(n),1))}else for(let[t,r]of Object.entries(e.attributes))e.setAttribute(t,new Ue(Kl(r.array,r.itemSize,n),r.itemSize,r.normalized))}function uy(e,n=2){let t={pieces:0,uncut:0,split:0,patch:0},r=[];e.traverse(i=>{i.isMesh&&!i.isInstancedMesh&&!i.isBatchedMesh&&!Array.isArray(i.material)&&i.material?.userData?.cupCut&&r.push(i)}),e.updateWorldMatrix(!0,!0);for(let i of[...new Set(r.map(a=>a.material))].sort((a,s)=>a.id-s.id))Zh(i);let o=new Map;for(let i of r){t.pieces++;let a=i.material,s=i.geometry,l=s.attributes.position;if(!l||l.isInterleavedBufferAttribute||s.groups.length||s.drawRange.start!==0||s.drawRange.count!==1/0||Object.keys(s.morphAttributes).length||!aE(i.matrixWorld))continue;let f=a.userData.cupCut,u={x:f.x-i.matrixWorld.elements[12],z:f.z-i.matrixWorld.elements[14]},d=o.get(s);if(!d){s.boundingBox||s.computeBoundingBox();let h=s.boundingBox,S=u.x<h.min.x-n||u.x>h.max.x+n||u.z<h.min.z-n||u.z>h.max.z+n?{count:0}:$h(l.array,s.index?.array??null,u,n);if(d={found:S,patch:null},S.count&&S.count<S.near.length&&!a.transparent){let p=Kh(s.index?.array??null,S.near);d.patch=sE(s,Yh(p.near)),lE(s,p.far),t.split++,t.patch+=S.count}o.set(s,d)}if(!(d.found.count&&!d.patch)){if(d.patch){let h=new Pt(d.patch,a);h.name=i.name?`${i.name} (round the cup)`:"round the cup";for(let S of["castShadow","receiveShadow","renderOrder","frustumCulled","visible","matrixAutoUpdate","customDepthMaterial","customDistanceMaterial"])h[S]=i[S];h.layers.mask=i.layers.mask,h.position.copy(i.position),h.quaternion.copy(i.quaternion),h.scale.copy(i.scale),h.userData={...i.userData},delete h.userData.keepGeometry;let g=i.parent;g.add(h),g.children.splice(g.children.indexOf(h),1),g.children.splice(g.children.indexOf(i)+1,0,h),h.updateMatrixWorld(!0)}i.material=Zh(a),t.uncut++}}return t}function Yi(e){let n=e.length,t=0;for(let r=0;r<n;r++){let[o,i]=e[r],[a,s]=e[(r+1)%n];t+=o*s-a*i}return t>0?-1:1}function Qh(e,n=Yi(e)){let t=e.length;return e.map((r,o)=>{let[i,a]=e[(o-1+t)%t],[s,l]=e[(o+1)%t],c=Math.hypot(s-i,l-a)||1;return[-(l-a)/c*n,(s-i)/c*n]})}function hy(e,{r:n=.01,every:t=Math.PI/12,sharp:r=Math.PI/6}={}){let o=e.length,i=Yi(e),a=(f,u)=>{let d=Math.hypot(u[0]-f[0],u[1]-f[1])||1;return[(u[0]-f[0])/d,(u[1]-f[1])/d]},s=([f,u])=>[-u*i,f*i],l=[],c=[];for(let f=0;f<o;f++){let u=e[f],d=a(e[(f-1+o)%o],u),h=a(u,e[(f+1)%o]),g=s(d),S=s(h),p=Math.acos(Math.max(-1,Math.min(1,g[0]*S[0]+g[1]*S[1])));if(p<r||g[0]*h[0]+g[1]*h[1]>=0){l.push(u),c.push(f);continue}let m=Math.atan2(g[1],g[0]),x=Math.sign(g[0]*S[1]-g[1]*S[0]),E=Math.ceil(p/t);for(let _=0;_<=E;_++){let M=m+x*p*_/E;l.push([u[0]+Math.cos(M)*n,u[1]+Math.sin(M)*n]),c.push(f)}}return[l,c]}var Sr={share:.6,fadeIn:.5,minFade:4,near:Js.full,end:150,fadeOut:.3,strength:1};function Jh(e,{longGrass:n=!0,shed:t=!1}={}){if(t||e==="standard"||!e)return null;let r=n?Js.radius[e]:void 0,o=r?r*Sr.share:Sr.near,i=o+Math.max(Sr.minFade,o*Sr.fadeIn),a=Sr.end;return{start:o,full:i,fadeFrom:a*(1-Sr.fadeOut),end:a,strength:Sr.strength}}var ep="far rough",cE="long grass";function tp(){let e=(ft==="high"||ft==="ultra")&&!Ll(cE),n=Jh(ft,{longGrass:e,shed:Ll(ep)});oo.gFarRough.value=n?[n.start,n.full,n.fadeFrom,n.end]:[0,1,2,3],oo.gFarRoughK.value=n?n.strength:0}_n(2.8,ep,tp,{of:"medium"});tp();var Yl=Pe&&On(Vt("effects",{}),ft).textures,Zl=Pe&&On(Vt("effects",{}),ft).wetshine,ql=yt||Zl,Jn=null,Ut={rough:0,apron:.25,deep:.5,semi:.75,fairway:1,fairwayEdge:1.1,wear:1.5,fringe:2,tee:2,divot:2.1,verge:2.2,path:2.5,green:3,lip:4,sand:5,bank:4,water:6};function jl(e,n){let t=Ut.green-n;return t!==0&&Object.assign(e,{polygonOffset:!0,polygonOffsetFactor:t,polygonOffsetUnits:t*2}),e.userData.groundLayer=n,e}function fE(){if(Jn)return Jn;let e=256,n=document.createElement("canvas");n.width=n.height=e;let t=n.getContext("2d");t.fillStyle="rgb(200,200,200)",t.fillRect(0,0,e,e);for(let r=0;r<9e3;r++){let o=Math.random()*e,i=Math.random()*e,a=Math.random()*Math.PI,s=2+Math.random()*5,l=150+Math.random()*100;t.strokeStyle=`rgba(${l},${l},${l},0.55)`,t.lineWidth=1,t.beginPath(),t.moveTo(o,i),t.lineTo(o+Math.cos(a)*s,i+Math.sin(a)*s),t.stroke()}return Jn=new yo(n),Jn.wrapS=Jn.wrapT=mn,Jn.anisotropy=8,Jn.colorSpace=gn,Jn}function Hy({light:e="#7e9a52",dark:n="#728c4c",stripeWidth:t=8,stripeAngle:r=Math.PI/2,patch:o=.22,patchScale:i=.03,detailScale:a=1.2,detail:s=.8,tint:l=.5,hole:c=null,edge:f=!1,layer:u=Ut.green,worn:d=0,soil:h="#7d6a4b",clumps:g=0,settle:S=!1,wind:p=0,dune:m=0,mow:x=0,mowDir:E=null,centre:_=null,cleanup:M=!1,rim:T=!1,edgeRings:A=!1,grain:v=null,shine:w=1}={}){let y=jl(new Rn({color:16777215}),u);f&&Object.assign(y,{transparent:!0,depthWrite:!1});let P=!!c&&c.r>0;jh(y,c);let D={gLight:{value:Xl(e,"grass",Vl(u))},gDark:{value:Xl(n,"grass",Vl(u))},gStripeWidth:{value:t},gStripeDir:{value:E?new et(...E).normalize():new et(Math.cos(r),Math.sin(r))},gMowKind:{value:x},gMowCentre:{value:new et(..._??[0,0])},gPatch:{value:o},gPatchScale:{value:i},gDetail:Pe?ko().tGrass:{value:fE()},gDetailScale:{value:a},gDetailStrength:{value:s},gTint:{value:l},gHole:{value:new J(c?.x??0,c?.z??0,c?.r??0)},gWorn:{value:d},gSoil:{value:new ye(h)},gClumps:{value:g},gWindy:{value:p},gDune:{value:m},gGrain:{value:new J(...v?[...new et(...v).normalize().toArray(),Ku.sheen]:[1,0,0])},gShine:{value:w}};return y.onBeforeCompile=N=>{Object.assign(N.uniforms,D,oo),N.vertexShader=N.vertexShader.replace("#include <common>",`#include <common>
varying vec3 gWorld;${f?`
attribute float gEdgeIn;
varying float gEdge;`:""}${T||A?`
attribute float gRimIn;
varying float gRim;`:""}`).replace("#include <project_vertex>",`#include <project_vertex>
gWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;${f?`
gEdge = gEdgeIn;`:""}${T||A?`
gRim = gRimIn;`:""}`),N.fragmentShader=N.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 gWorld;
        uniform vec3 gLight;
        uniform vec3 gDark;
        uniform float gStripeWidth;
        uniform vec2 gStripeDir;
        uniform float gMowKind;
        uniform vec2 gMowCentre;
        uniform float gPatch;
        uniform float gPatchScale;
        uniform sampler2D gDetail;
        uniform float gDetailScale;
        uniform float gDetailStrength;
        uniform float gTint;
        uniform vec3 gHole;
        uniform float gWorn;
        uniform vec3 gSoil;
        uniform float gClumps;
        uniform float gWindy;
        uniform float gDune;
        uniform vec3 gGrain;
        uniform float gShine;
        ${f?"varying float gEdge;":""}
        ${T||A?"varying float gRim;":""}
        ${Pe?It?`#define GROUND_FINE
#define GROUND_PHONE`:`#define GROUND_FINE
#define GROUND_TEX`:""}
        ${Yl?"#define GROUND_HERO":""}
        ${ql?"#define GROUND_PUDDLES":""}
        ${Zl&&!S?"#define GROUND_SHINE":""}
        ${Oh}
        ${Hh}
        float gPuddle = 0.0;
        float gDrops = 0.0;`).replace("#include <map_fragment>",`#include <map_fragment>
        {
          vec2 w = gWorld.xz;
          float stripe = 0.0;
          // Soft-edged bands, their edges wavering as a mower's do, in the
          // hole's pattern.
          if (gStripeWidth > 0.0) stripe = ${A?`gMow(${Ih.phase.toFixed(3)} - gRim / gStripeWidth + gWaver(w))`:"gMowing(w, gStripeDir, gStripeWidth, gMowKind, gMowCentre)"};
          ${M?"stripe = G_CLEANUP;":""}
          ${T?"stripe = mix(stripe, G_CLEANUP, 1.0 - smoothstep(0.55, 0.8, gRim));":""}
          // Far off - from high in a flyover - the long grass's and deep
          // rough's strongest patches eased (to the rough's), so round a
          // links hole its long grass isn't a dark, blotched band beside
          // the fairways (the owner: "a dark streaky band"). Close to, as
          // ever. (No more lookups: only how strong.)
          float gFarEase = smoothstep(${(S?er.from:er.fromAll).toFixed(1)}, ${(S?er.to:er.toAll).toFixed(1)}, distance(gWorld, cameraPosition));
          float gPatchK = mix(gPatch, min(gPatch, ${er.patch.toFixed(2)}), gFarEase);
          float gClumpK = mix(gClumps, min(gClumps, ${er.clumps.toFixed(2)}), gFarEase);
          vec3 grass = gGrassBase(mix(gLight, gDark, stripe), w, gPatchK, gPatchScale, gTint);
          if (gClumps > 0.0) grass = gRoughPatches(grass, w, gClumpK);
          if (gGrain.z > 0.0) {
            // The grain: blades lying away from the eye catch the sky and
            // look silvery and light, lying towards it show their darker
            // sides - so a green reads lighter down-grain, darker into it,
            // a little patchily, as the grass leans more in some spots.
            vec2 look = normalize(gWorld.xz - cameraPosition.xz + vec2(1e-4));
            float k = dot(look, gGrain.xy) * (0.75 + 0.5 * gNoise(w * 0.35 + 17.0));
            grass *= 1.0 + gGrain.z * k;
          }
          ${m>0?`          if (gDune > 0.0) {
            // Over a dune's crest the grass thins over the sand, paler; down
            // in a swale it's lusher and greener - by its height alone, as
            // its tufts are (look/groundbits.js TUFT_GROUND), so the ground
            // and the tufts on it are one colour. (It was paler up a dune's
            // face too, by the ground's slope: the slope changes triangle
            // by triangle, so the ground showed in pale straight-edged
            // blocks between tufts that had none of it - the owner, 7
            // December 2026: "clear distinct long straight lines".)
            float crest = smoothstep(0.7, 2.6, gWorld.y);
            float hollow = 1.0 - smoothstep(-0.5, 0.25, gWorld.y);
            float thin = crest * 0.6;
            grass = mix(grass, grass * vec3(1.22, 1.12, 0.84), gDune * 0.55 * thin);
            grass = mix(grass, grass * vec3(0.86, 1.05, 0.88), gDune * 0.5 * hollow);
          }`:""}
          if (gWindy > 0.0) grass = gWindWaves(grass, w, gWorld, gWindy);
          // Past the long grass, the rough read as standing grass (look/farrough.js).
          ${Pe?"grass = gFarRoughLook(grass, w, gWorld, gWindy); glAir = gAir;":""}
          float d;
          float fade;
          grass = gBlades(grass, w, gDetail, gDetailScale, gDetailStrength, d, fade);
          // Under the long grass close to, its blades bolder (NEAR_FLOOR).
          if (gClumps > 0.5) grass *= 1.0 + ${_r.boost.toFixed(2)} * fade * (d - ${_r.mean.toFixed(3)}) * (1.0 - smoothstep(${_r.from.toFixed(1)}, ${_r.to.toFixed(1)}, distance(gWorld, cameraPosition)));
          // Laid grass: the blade picture again, larger, on the rough's
          // ground between the clumps (sim/tufts.mjs LAID_GRASS).
          if (gClumps > 0.5) grass = gLaidGrass(grass, w, gWorld, gDetail, gDetailScale, 1.0);
          #ifdef GROUND_FINE
          // Daisies and dandelions in the rough, close up (not on the
          // phone: a pixel's too big for one).
          #ifndef GROUND_PHONE
          if (gClumps > 0.0) grass = gFlowers(grass, w, min(gClumps, 1.0));
          #endif
          #endif
          ${f?`// Worn: scuffs of bare soil through the grass, most where it's
          // worn hardest (the middle of a track, next to the path), and the
          // grass round them drier and browner - never an even stripe.
          if (gWorn > 0.0) {
            float scuff = 0.55 * gNoise(w * 1.1 + 11.0) + 0.45 * gNoise(w * 3.7 + 3.0);
            float bare = smoothstep(0.7, 0.92, scuff + gEdge * 0.12) * gWorn * gEdge;
            // Drier and paler as it wears, unevenly.
            float dryer = gWorn * gEdge * (0.45 + 0.55 * gNoise(w * 0.7 + 23.0));
            grass = mix(grass, grass * vec3(1.12, 1.04, 0.74), dryer);
            vec3 soil = gSoil * (0.8 + 0.4 * gNoise(w * 7.0 + 2.0)) * mix(1.0, 0.7 + d * 0.5, fade);
            grass = mix(grass, soil, bare);
          }`:""}
          // And the long grass and deep rough far off settle towards their
          // own plain colour - as the country picture paints the long
          // grass past them - rather than a dark, blotched band (their
          // patches, the far macro grain and the dunes' hollows together).
          ${S?`grass = mix(grass, mix(gLight, gDark, 0.5) * ${er.flat.toFixed(2)}, gFarEase * ${er.settle.toFixed(2)});`:""}
          // A shade darker after rain.
          grass = gWetGround(grass);
          ${ql?`// On Ultra (or with wet reflections), after rain: puddles lying in the turf - in patches,
          // more and bigger the wetter it is, ragged at their edges; never
          // on the green with the cup.
          if (gWet > 0.05 && gHole.z <= 0.0) {
            float pn = 0.7 * gNoise(w * 0.09 + 31.0) + 0.3 * gNoise(w * 0.6 + 5.0);
            gPuddle = smoothstep(0.86 - 0.2 * gWet, 0.9 - 0.2 * gWet, pn) * smoothstep(0.05, 0.4, gWet);
            // The grass at a puddle's edge darker, soaked.
            grass *= 1.0 - 0.3 * smoothstep(0.78 - 0.2 * gWet, 0.88 - 0.2 * gWet, pn) * gWet;
          }`:""}
          ${Pe?`// While it rains (the Rain on the ground switch): drops splashing
          // on the turf near the camera - in half-metre cells, each its own
          // time, a ring spreading and fading - more the harder it rains.
          if (gRain > 0.02) {
            vec2 dc = floor(gWorld.xz * 2.0);
            vec2 df = fract(gWorld.xz * 2.0) - 0.5;
            float dh = fract(sin(dot(dc, vec2(12.9898, 78.233))) * 43758.5453);
            float dt = fract(gTime * 1.7 + dh * 7.0);
            vec2 dat = (vec2(fract(dh * 7.13), fract(dh * 3.71)) - 0.5) * 0.5;
            float dr = length(df - dat);
            float near = 1.0 - smoothstep(10.0, 28.0, distance(cameraPosition.xz, gWorld.xz));
            gDrops = (1.0 - smoothstep(0.0, 0.025, abs(dr - dt * 0.24))) * (1.0 - dt) * step(dh, gRain * 0.8) * near;
          }`:""}
          diffuseColor.rgb *= gDistance(grass, gWorld);
          ${P?`// The cup's hole - only in the patch round the cup (look/cupcut.js:
          // anywhere else the twin without it is drawn, GROUND_UNCUT).
          #ifndef GROUND_UNCUT
          if (gHole.z > 0.0 && distance(gWorld.xz, gHole.xy) < gHole.z) discard;
          #endif`:""}
          ${f?`// A ragged, soft line where it gives way to the ground beneath.
          float cut = 0.2 + 0.45 * gNoise(w * 0.35) + 0.2 * gNoise(w * 1.7);
          // Worn grass fades in softly and in clumps - thin here, thick
          // there - rather than to a ragged line.
          diffuseColor.a *= gWorn > 0.0
            ? smoothstep(0.12, 0.55, gEdge * (0.2 + 1.0 * gNoise(w * 1.3 + 7.0) + 0.45 * gNoise(w * 3.4)))
            : smoothstep(cut - 0.14, cut + 0.14, gEdge);`:""}
        }`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${Pe?Bh("gLean"):""}`).replace("#include <opaque_fragment>",`#if defined(GROUND_PUDDLES) && defined(USE_FOG)
        if (gPuddle > 0.0) {
          vec3 pv = normalize(cameraPosition - gWorld);
          float pf = 0.3 + 0.7 * pow(1.0 - max(pv.y, 0.0), 4.0);
          vec3 sky = fogColor * 1.05;
          outgoingLight = mix(outgoingLight, mix(outgoingLight * 0.45, sky, pf), gPuddle);
        }
        #endif
        // The drops' rings: a glint of the sky's light, faint on the turf,
        // clear on a puddle.
        #ifdef USE_FOG
        if (gDrops > 0.0) outgoingLight = mix(outgoingLight, fogColor * 1.15, gDrops * mix(0.22, 0.7, gPuddle));
        #endif
        // Wet turf's sheen: the sky's light off it, little looking down on
        // it, more looking along it (a Fresnel rise), in patches as water
        // lies unevenly in a sward. (Not on the long grass and deep rough,
        // which don't lie flat to shine: a hundred metres off in the rain
        // they went a pale grey under it, and the trees on them read as
        // standing on a fairway. And the rough far less than mown grass
        // (gShine): it did the same along the show reel's 15th in the rain.)
        #if defined(GROUND_SHINE) && defined(USE_FOG)
        if (gWet > 0.02) {
          vec3 sv = normalize(cameraPosition - gWorld);
          float graze = pow(1.0 - max(sv.y, 0.0), 5.0);
          float lies = 0.55 + 0.45 * gNoise(gWorld.xz * 0.21 + 11.0);
          float sheen = gWet * (0.04 + 0.42 * graze) * lies * gShine;
          outgoingLight = mix(outgoingLight, fogColor * 1.08, sheen);
        }
        #endif
        #include <opaque_fragment>`)},y.customProgramCacheKey=()=>`grass-v14${m>0?"d":""}-${Uh}-${yt?"u":Pe?"h":"s"}${Yl?"-hero":""}${It?"-p":""}${f?"-edge":""}${M?"-clean":""}${T?"-rim":""}${A?"-er2":""}${Zl?"-shine":""}${S?"-st":""}${P?"-cup":""}-r1`,cn(y,"grass",{light:D.gLight.value,dark:D.gDark.value,stripeWidth:t,stripeAngle:r,mow:x,mowDir:E,centre:_,cleanup:M,rim:T,edgeRings:A,patch:o,patchScale:i,detailScale:a,detail:s,detailMap:D.gDetail,tint:l,hole:c,edge:f,layer:u,worn:d,soil:h,clumps:g,settle:S,wind:p,dune:m,grain:v,fine:Pe,hero:Yl,tex:Pe,puddleDark:ql}),Qn(y,"ground")}function By(e,n,t=()=>0,r=0){return uE(e,[{off:0,edge:1},{off:n,edge:0}],t,r)}function uE(e,n,t=()=>0,r=0){let o=e.length,i=Yi(e),a=Qh(e,i),s=typeof n=="function"?n:()=>n,l=e.map((g,S)=>s(S)),c=l[0].length,f=[],u=[],d=[];for(let g=0;g<o;g++){let[S,p]=e[g],[m,x]=a[g];for(let E of l[g]){let _=S+m*E.off,M=p+x*E.off;f.push(_,t(_,M)+r,M),u.push(E.edge)}for(let E=0;E+1<c;E++){let _=g*c+E,M=(g+1)%o*c+E,T=l[g][E+1].off>l[g][E].off;i>0===T?d.push(_,_+1,M,M,_+1,M+1):d.push(_,M,_+1,M,M+1,_+1)}}let h=new Mt;return h.setAttribute("position",new en(f,3)),h.setAttribute("gEdgeIn",new en(u,1)),h.setIndex(d),h.computeVertexNormals(),h}function Gy(e,n,t,r){let o=e.geometry.attributes.position,i=new Float32Array(o.count);for(let a=0;a<o.count;a++){let s=o.getX(a)-n,l=o.getZ(a)-t;i[a]=r(Math.atan2(l,s))-Math.hypot(s,l)}return e.geometry.setAttribute("gRimIn",new Ue(i,1)),e}function ky(e){return{mow:e.kind,mowDir:Fh(e.dir)}}function zy(e,n,t,r,o=1){let i=[],a=(s,l,c,f)=>{let u=Math.max(1,Math.ceil(Math.hypot(c-s,f-l)/o));for(let d=0;d<u;d++)i.push([s+(c-s)*d/u,l+(f-l)*d/u])};return a(e,n,t,n),a(t,n,t,r),a(t,r,e,r),a(e,r,e,n),i}var _t=mt,np=1,qi=1.25,er={fromAll:90,toAll:240,from:25,to:110,patch:.2,clumps:.6,flat:.92,settle:.75},Vy={rough:{light:_t.rough[0],dark:_t.rough[1],stripeWidth:0,patch:.35,patchScale:.02,detailScale:.9,tint:.7,clumps:np,wind:1,shine:.25,layer:Ut.rough},deep:{light:_t.deep,dark:_t.deep,stripeWidth:0,patch:.45,patchScale:.05,detailScale:.7,detail:1,tint:.8,clumps:qi,wind:1,settle:!0,layer:Ut.deep},duneRough:{light:_t.duneRough,dark:_t.duneRough,stripeWidth:0,patch:.2,patchScale:.03,detailScale:.9,detail:1,tint:.6,clumps:np*.8,wind:2,dune:1,shine:.25,layer:Ut.rough},fescue:{light:_t.fescue,dark:_t.fescueDry,stripeWidth:0,patch:.22,patchScale:.035,detailScale:.6,detail:1,tint:.6,clumps:qi*.7,wind:2.6,dune:1,settle:!0,layer:Ut.deep},hay:{light:_t.hay,dark:_t.hayDry,stripeWidth:0,patch:.25,patchScale:.03,detailScale:.6,detail:1,tint:.55,clumps:qi*.6,wind:3.2,dune:1,settle:!0,layer:Ut.deep},longGreen:{light:_t.longGreen,dark:_t.longGreen,stripeWidth:0,patch:.65,patchScale:.035,detailScale:.7,detail:1,tint:.9,clumps:qi*1.3,wind:2.3,dune:.7,settle:!0,layer:Ut.deep},fairway:{light:_t.fairway[0],dark:_t.fairway[1],stripeWidth:9,stripeAngle:Math.PI/2,patch:.18,layer:Ut.fairway},semi:{light:_t.firstCut[0],dark:_t.firstCut[1],stripeWidth:0,patch:.26,patchScale:.03,detailScale:.8,tint:.6,clumps:.35,wind:.5,shine:.6,layer:Ut.semi},green:{light:_t.green[0],dark:_t.green[1],stripeWidth:3,stripeAngle:0,patch:.1,patchScale:.08,detailScale:.5,detail:.5,tint:.2,layer:Ut.green},fringe:{light:_t.fringe,dark:_t.fringe,stripeWidth:0,patch:.12,detailScale:.7,layer:Ut.fringe},tee:{light:_t.tee[0],dark:_t.tee[1],stripeWidth:1.5,stripeAngle:0,patch:.1,layer:Ut.tee}};function Wy(e,n,t=Ut.fairway){let r=new Pt(e,n);return r.renderOrder=-10+t,r.receiveShadow=!0,r}var dE=Object.freeze({pine:1.23,leaf:.68,plane:.7,birch:.39,willowleaf:.49,poplar:.53,bush:.31,oak:1.07,chestnut:1.53,chestnutwhorl:1.53,spruce:1.06,beech:1.31,hawthorn:.45,scots:.95,cedar:.95,holly:.43}),hE=.6,pE=.25,rp=60,Zi=e=>(dE[e]??1)*hE;function op(e,n,t){let r=a=>Math.min(rp,Math.max(1,Math.ceil(a/t-pE))),[o,i]=[r(e),r(n)];return o*i===1?[0,0]:[o,i]}function ip(e,n){let t=Math.min(rp-1,2*Math.round((2*e/n-1)/2)+1);return t>=3?t:0}function Ql(e,n,t){let r=Math.sin(e*12.9898+n*78.233+t*37.719)*43758.5453;return Math.floor((r-Math.floor(r))*256)&255}var Er=4,Jl=(e,n,t,r=!1)=>[e,n,t&255,r?1:0],ap=.47,sp=.4;var mE={least:.78,turn:.3,drop:.12,shade:[.84,1.16],tint:[1.07,1.03,.88],sharp:.7,far:[12,6]},gE=`attribute vec4 leafTile;
varying vec4 vLeafTile;`,_E="vLeafTile = floor(leafTile * 255.0 + 0.5);",vE="varying vec4 vLeafTile;";function xE(e,n,t=!0){let r=i=>i.toFixed(5),o=mE;return`#ifdef USE_MAP
  vec2 fLeafUv = vMapUv;
  vec4 sampledDiffuseColor;
  {
    vec2 tCs = vec2(${r(1/e)}, ${r(1/n)});
    vec2 tOrg = floor(vMapUv / tCs) * tCs;
    vec2 tC = (vMapUv - tOrg) / tCs;
    vec2 tK = max(vLeafTile.xy, vec2(1.0));
    float tZ = vLeafTile.z;
    vec2 tT = tC * tK;
    vec2 tDx = dFdx(tT);
    vec2 tDy = dFdy(tT);
    // (How much of the card's picture shown once: by a cluster's size on screen.)
    float tFar = smoothstep(${r(1/o.far[0])}, ${r(1/o.far[1])}, max(length(tDx), length(tDy)));
    float tCut = 0.0;
    float tShift = 0.0;
    vec2 tI = floor(tT);
    if (tK.x > 1.5 && mod(tI.y + tZ, 2.0) > 0.5) {
      tT.x += 0.5;
      tShift = 0.5;
      tI.x = floor(tT.x);
      if (tI.x < 0.5 || tI.x > tK.x - 0.5) tCut = 1.0;
    }
    vec2 tF = tT - tI;
    float tH = fract(sin(dot(tI + tZ, vec2(12.9898, 78.233))) * 43758.5453);
    float tH2 = fract(sin(dot(tI + tZ, vec2(39.346, 11.135))) * 24634.6345);
    float tH3 = fract(tH2 * 17.0);
    if (tH < 0.5) tF.x = 1.0 - tF.x;
    if (fract(tH * 4.0) < 0.5) tF.y = 1.0 - tF.y;
    if (fract(tH * 16.0) < 0.5) { tF = tF.yx; tDx = tDx.yx; tDy = tDy.yx; }
    float tS = ${r(o.least)} + ${r(1-o.least)} * fract(tH * 64.0);
    float tR = (fract(tH2 * 5.0) - 0.5) * ${r(o.turn*2)};
    vec2 tP = tF - 0.5;
    tP = vec2(tP.x * cos(tR) - tP.y * sin(tR), tP.x * sin(tR) + tP.y * cos(tR)) / tS;
    tP += (vec2(tH3, fract(tH3 * 7.0)) - 0.5) * (1.0 - tS) / tS;
    tF = tP + 0.5;
    if (tF.x < 0.0 || tF.x > 1.0 || tF.y < 0.0 || tF.y > 1.0) tCut = 1.0;
    if (tH2 < ${r(o.drop)} && tK.x * tK.y > 3.5) tCut = 1.0;
    // (A shoot end: only the clusters inside its rim.)
    if (vLeafTile.w > 0.5 && length((tI + 0.5 - vec2(tShift, 0.0)) / tK - 0.5) + ${r(sp)} / tK.x > ${r(ap)}) tCut = 1.0;
    vec2 tUv = tOrg + (0.01 + clamp(tF, 0.0, 1.0) * 0.98) * tCs;
    vec4 tLeaf = textureGrad(map, tUv, tDx * tCs * ${r(o.sharp)} / tS, tDy * tCs * ${r(o.sharp)} / tS);
    tLeaf.a *= 1.0 - tCut;
    ${t?`tLeaf.rgb *= (${r(o.shade[0])} + ${r(o.shade[1]-o.shade[0])} * fract(tH * 256.0)) * mix(vec3(1.0), vec3(${o.tint.map(r).join(", ")}), fract(tH2 * 29.0));`:""}
    // (A card showing its picture once: exactly as it was.)
    bool tOn = vLeafTile.x * vLeafTile.y > 0.5;
    if (tOn) fLeafUv = tUv;
    vec4 tOne = texture2D(map, vMapUv);
    sampledDiffuseColor = tOn ? mix(tLeaf, tOne, tFar) : tOne;
  }
  diffuseColor *= sampledDiffuseColor;
#endif`}function ec(e,n,t,r=!0){e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
${gE}`).replace("#include <uv_vertex>",`#include <uv_vertex>
${_E}`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
${vE}`).replace("#include <map_fragment>",xE(n,t,r)).replace(/vMapUv \* LEAF_GRID/g,"fLeafUv * LEAF_GRID")}var SE={solid:[70,130],back:.62};function lp(e,n,t,r,o=SE){let i=a=>a.toFixed(5);return`// Its kind's clusters at its cards' size, each turned by chance, and
        // clear between them - no dark balloon under the leaves.
        float tSpans[${t.length}] = float[${t.length}](${t.map(i).join(", ")});
        tQ *= ${i(r)} / tSpans[int(vCell.x * ${i(e)} + 0.5) + int(vCell.y * ${i(n)} + 0.5) * ${e}];
        vec2 tDqx = dFdx(tQ);
        vec2 tDqy = dFdy(tQ);
        vec2 tQi = floor(tQ);
        vec2 tQf = tQ - tQi;
        float tQh = fract(sin(dot(tQi + vCell * 16.0, vec2(12.9898, 78.233))) * 43758.5453);
        if (tQh < 0.5) tQf.x = 1.0 - tQf.x;
        if (fract(tQh * 4.0) < 0.5) tQf.y = 1.0 - tQf.y;
        if (fract(tQh * 16.0) < 0.5) { tQf = tQf.yx; tDqx = tDqx.yx; tDqy = tDqy.yx; }
        vec2 tUv = vCell + (0.02 + tQf * 0.96) * tCellSize;
        vec4 tLeaf = textureGrad(tLeaves, tUv, tDqx * tCellSize, tDqy * tCellSize);
        diffuseColor.a *= mix(smoothstep(0.2, 0.6, tLeaf.a), 1.0, smoothstep(${i(o.solid[0])}, ${i(o.solid[1])}, length(vViewPosition)));
        if (diffuseColor.a < 0.04) discard;
        // (Its far side, seen between the clusters: in the tree's shade.)
        if (!gl_FrontFacing) diffuseColor.rgb *= ${i(o.back)};`}function We(e,n=!1){let t=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),o=new Set(Object.keys(e[0].morphAttributes)),i={},a={},s=e[0].morphTargetsRelative,l=new Mt,c=0;for(let f=0;f<e.length;++f){let u=e[f],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in u.attributes){if(!r.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;i[h]===void 0&&(i[h]=[]),i[h].push(u.attributes[h]),d++}if(d!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(s!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in u.morphAttributes){if(!o.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;a[h]===void 0&&(a[h]=[]),a[h].push(u.morphAttributes[h])}if(n){let h;if(t)h=u.index.count;else if(u.attributes.position!==void 0)h=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,h,f),c+=h}}if(t){let f=0,u=[];for(let d=0;d<e.length;++d){let h=e[d].index;for(let g=0;g<h.count;++g)u.push(h.getX(g)+f);f+=e[d].attributes.position.count}l.setIndex(u)}for(let f in i){let u=cp(i[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,u)}for(let f in a){let u=a[f][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let d=0;d<u;++d){let h=[];for(let S=0;S<a[f].length;++S)h.push(a[f][S][d]);let g=cp(h);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(g)}}}return l}function cp(e){let n,t,r,o=-1,i=0;for(let c=0;c<e.length;++c){let f=e[c];if(n===void 0&&(n=f.array.constructor),n!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(r===void 0&&(r=f.normalized),r!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(o===-1&&(o=f.gpuType),o!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;i+=f.count*t}let a=new n(i),s=new Ue(a,t,r),l=0;for(let c=0;c<e.length;++c){let f=e[c];if(f.isInterleavedBufferAttribute){let u=l/t;for(let d=0,h=f.count;d<h;d++)for(let g=0;g<t;g++){let S=f.getComponent(d,g);s.setComponent(d+u,g,S)}}else a.set(f.array,l);l+=f.count*t}return o!==void 0&&(s.gpuType=o),s}function tc(e,n=1e-4){n=Math.max(n,Number.EPSILON);let t={},r=e.getIndex(),o=e.getAttribute("position"),i=r?r.count:o.count,a=0,s=Object.keys(e.attributes),l={},c={},f=[],u=["getX","getY","getZ","getW"],d=["setX","setY","setZ","setW"];for(let x=0,E=s.length;x<E;x++){let _=s[x],M=e.attributes[_];l[_]=new M.constructor(new M.array.constructor(M.count*M.itemSize),M.itemSize,M.normalized);let T=e.morphAttributes[_];T&&(c[_]||(c[_]=[]),T.forEach((A,v)=>{let w=new A.array.constructor(A.count*A.itemSize);c[_][v]=new A.constructor(w,A.itemSize,A.normalized)}))}let h=n*.5,g=Math.log10(1/n),S=Math.pow(10,g),p=h*S;for(let x=0;x<i;x++){let E=r?r.getX(x):x,_="";for(let M=0,T=s.length;M<T;M++){let A=s[M],v=e.getAttribute(A),w=v.itemSize;for(let y=0;y<w;y++)_+=`${Math.trunc(v[u[y]](E)*S+p)},`}if(_ in t)f.push(t[_]);else{for(let M=0,T=s.length;M<T;M++){let A=s[M],v=e.getAttribute(A),w=e.morphAttributes[A],y=v.itemSize,P=l[A],D=c[A];for(let N=0;N<y;N++){let L=u[N],H=d[N];if(P[H](a,v[L](E)),w)for(let B=0,I=w.length;B<I;B++)D[B][H](a,w[B][L](E))}}t[_]=a,f.push(a),a++}}let m=e.clone();for(let x in e.attributes){let E=l[x];if(m.setAttribute(x,new E.constructor(E.array.slice(0,a*E.itemSize),E.itemSize,E.normalized)),x in c)for(let _=0;_<c[x].length;_++){let M=c[x][_];m.morphAttributes[x][_]=new M.constructor(M.array.slice(0,a*M.itemSize),M.itemSize,M.normalized)}}return m.setIndex(f),m}function Zy(e,n=Math.PI/3){let t=e.index?e.toNonIndexed():e,r=t.attributes.position,o=r.count,i;if(r.isBufferAttribute===!0&&r.itemSize===3&&r.normalized===!1)i=r.array;else{i=new Float64Array(o*3);for(let _=0;_<o;_++)i[3*_+0]=r.getX(_),i[3*_+1]=r.getY(_),i[3*_+2]=r.getZ(_)}let a=Math.cos(n),s=(1+1e-10)*100,l=o/3,c=new Float64Array(l*3);for(let _=0;_<l;_++){let M=9*_,T=i[M+0],A=i[M+1],v=i[M+2],w=i[M+3],y=i[M+4],P=i[M+5],D=i[M+6],N=i[M+7],L=i[M+8],H=D-w,B=N-y,I=L-P,V=T-w,X=A-y,K=v-P,Q=B*K-I*X,ge=I*V-H*K,xe=H*X-B*V,De=1/(Math.sqrt(Q*Q+ge*ge+xe*xe)||1);c[3*_+0]=Q*De,c[3*_+1]=ge*De,c[3*_+2]=xe*De}let f=new Int32Array(o),u=new Float64Array(o*3),d=1;for(;d<o*2;)d<<=1;let h=d-1,g=new Int32Array(d),S=0;for(let _=0;_<o;_++){let M=3*_,T=Math.trunc(i[M+0]*s),A=Math.trunc(i[M+1]*s),v=Math.trunc(i[M+2]*s),w=(Math.imul(T,73856093)^Math.imul(A,19349663)^Math.imul(v,83492791))&h;for(;;){let y=g[w];if(y===0){let D=3*S;u[D+0]=T,u[D+1]=A,u[D+2]=v,g[w]=S+1,f[_]=S++;break}let P=3*(y-1);if(u[P+0]===T&&u[P+1]===A&&u[P+2]===v){f[_]=y-1;break}w=w+1&h}}let p=new Int32Array(S+1);for(let _=0;_<o;_++)p[f[_]+1]++;for(let _=0;_<S;_++)p[_+1]+=p[_];let m=new Int32Array(o),x=p.slice(0,S);for(let _=0;_<l;_++){let M=3*_;m[x[f[M+0]]++]=_,m[x[f[M+1]]++]=_,m[x[f[M+2]]++]=_}let E=new Float32Array(o*3);for(let _=0;_<l;_++){let M=3*_,T=c[M+0],A=c[M+1],v=c[M+2];for(let w=0;w<3;w++){let y=M+w,P=f[y],D=0,N=0,L=0;for(let B=p[P],I=p[P+1];B<I;B++){let V=3*m[B],X=c[V+0],K=c[V+1],Q=c[V+2];T*X+A*K+v*Q>a&&(D+=X,N+=K,L+=Q)}let H=1/(Math.sqrt(D*D+N*N+L*L)||1);E[3*y+0]=D*H,E[3*y+1]=N*H,E[3*y+2]=L*H}}return t.setAttribute("normal",new Ue(E,3,!1)),t}var EE={size:70,fine:26,hue:.03,sat:.08,light:.055};function fp(e,n,t=0){let r=EE,o=ci(e,n,r.size,t^334461)*2-1,i=ci(e+113.7,n-41.3,r.fine,t^11239)*2-1,a=.7*o+.3*i,s=ci(e-57.1,n+89.9,r.size*1.3,t^30657)*2-1;return{hue:-r.hue*a,sat:r.sat*s,light:r.light*a}}var zo={radius:9,crowded:6,hue:.012,sat:.04,light:.045};function up(e,{radius:n=zo.radius,crowded:t=zo.crowded}={}){let r=n,o=new Map,i=(l,c)=>l*73856093+c*19349663;e.forEach(([l,c],f)=>{let u=i(Math.floor(l/r),Math.floor(c/r)),d=o.get(u);d?d.push(f):o.set(u,[f])});let a=new Float32Array(e.length),s=n*n;return e.forEach(([l,c],f)=>{let u=Math.floor(l/r),d=Math.floor(c/r),h=0;for(let g=u-1;g<=u+1;g++)for(let S=d-1;S<=d+1;S++)for(let p of o.get(i(g,S))??[]){if(p===f)continue;let m=e[p][0]-l,x=e[p][1]-c;m*m+x*x<=s&&h++}a[f]=Math.max(0,1-h/t)}),a}function dp(e,n){let t=n*2-1;return{hue:e.hue-zo.hue*t,sat:e.sat+zo.sat*t,light:e.light+zo.light*t}}var Mr={r:{oak:2.1,leaf:1.8,willow:1.9,poplar:1.3,birch:1.2,bush:1,pine:1.7,scots:1.7,spruce:1.6,column:1.1,snag:.9,beech:2.2,chestnut:2,cedar:2.3,holly:1.1,hawthorn:1.2},least:.6,most:3,needles:new Set(["pine","scots","spruce","column","cedar"]),lift:.02},hp={leaves:[1,1,1],needles:[1.12,.92,.78],soil:[.92,.9,.88]};function pp(e,n=1,t=0){let r=Mr.r[e]??Mr.r.leaf,o=Math.min(Mr.most,Math.max(Mr.least,r*n)),i=e==="snag"?"soil":Mr.needles.has(e)?"needles":"leaves",a=Math.sin((t+1)*12.9898)*43758.5453;return{r:o,litter:i,turn:(a-Math.floor(a))*Math.PI*2}}var nc=1024;function*mp(e){let n=e.index,t=e.getAttribute("position");if(t===void 0)return;let r=e.getAttribute("normal");if(r===void 0||r.count!==t.count)r=new Ue(new Float32Array(t.count*3),3),e.setAttribute("normal",r);else for(let g=0,S=r.count;g<S;g++)r.setXYZ(g,0,0,0);let o=new J,i=new J,a=new J,s=new J,l=new J,c=new J,f=new J,u=new J,d=0;if(n)for(let g=0,S=n.count;g<S;g+=3){let p=n.getX(g+0),m=n.getX(g+1),x=n.getX(g+2);o.fromBufferAttribute(t,p),i.fromBufferAttribute(t,m),a.fromBufferAttribute(t,x),f.subVectors(a,i),u.subVectors(o,i),f.cross(u),s.fromBufferAttribute(r,p),l.fromBufferAttribute(r,m),c.fromBufferAttribute(r,x),s.add(f),l.add(f),c.add(f),r.setXYZ(p,s.x,s.y,s.z),r.setXYZ(m,l.x,l.y,l.z),r.setXYZ(x,c.x,c.y,c.z),++d%nc===0&&Ot()&&(yield)}else for(let g=0,S=t.count;g<S;g+=3)o.fromBufferAttribute(t,g+0),i.fromBufferAttribute(t,g+1),a.fromBufferAttribute(t,g+2),f.subVectors(a,i),u.subVectors(o,i),f.cross(u),r.setXYZ(g+0,f.x,f.y,f.z),r.setXYZ(g+1,f.x,f.y,f.z),r.setXYZ(g+2,f.x,f.y,f.z),++d%nc===0&&Ot()&&(yield);let h=new J;for(let g=0,S=r.count;g<S;g++)h.fromBufferAttribute(r,g),h.normalize(),r.setXYZ(g,h.x,h.y,h.z),++d%nc===0&&Ot()&&(yield);r.needsUpdate=!0}function ME(e){return()=>(e=Math.imul(e,1664525)+1013904223|0,(e>>>0)/4294967296)}var ao=null;function bE(){if(ao)return ao;let e=512,n=document.createElement("canvas");n.width=n.height=e;let t=n.getContext("2d"),r=ME(61447),o=e/2;for(let i=0;i<160;i++){let a=r()*Math.PI*2,s=Math.pow(r(),.7)*o*.78,l=o*(.08+r()*.16)*(1-s/o*.5),c=t.createRadialGradient(o+Math.cos(a)*s,o+Math.sin(a)*s,0,o+Math.cos(a)*s,o+Math.sin(a)*s,l),f=40+r()*22,u=.34+r()*.2;c&&(c.addColorStop(0,`rgba(${f+22},${f+10},${f-6},${u})`),c.addColorStop(1,`rgba(${f+22},${f+10},${f-6},0)`),t.fillStyle=c,t.fillRect(0,0,e,e))}for(let i=0;i<900;i++){let a=r()*Math.PI*2,s=Math.pow(r(),.85)*o*.86,l=1-Math.pow(s/(o*.86),2);if(r()>l+.15)continue;let c=r(),[f,u,d]=c<.45?[118,82,44]:c<.75?[150,112,60]:c<.9?[92,64,38]:[98,110,52],h=.8+r()*.4;t.save(),t.translate(o+Math.cos(a)*s,o+Math.sin(a)*s),t.rotate(r()*Math.PI),t.fillStyle=`rgba(${f*h},${u*h},${d*h},${.6+r()*.35})`,t.beginPath(),t.ellipse(0,0,3+r()*4,1.6+r()*2,0,0,Math.PI*2),t.fill(),t.restore()}t.lineCap="round";for(let i=0;i<70;i++){let a=r()*Math.PI*2,s=r()*o*.7,l=o+Math.cos(a)*s,c=o+Math.sin(a)*s,f=r()*Math.PI,u=6+r()*16;t.strokeStyle=`rgba(${60+r()*30},${44+r()*20},28,${.55+r()*.3})`,t.lineWidth=1+r()*1.4,t.beginPath(),t.moveTo(l,c),t.lineTo(l+Math.cos(f)*u,c+Math.sin(f)*u),t.stroke()}for(let i=0;i<6;i++){let a=i/6*Math.PI*2+r()*.6;t.strokeStyle="rgba(58,40,24,0.55)",t.lineWidth=7-i*.4,t.beginPath(),t.moveTo(o,o);let s=o*(.22+r()*.18),l=(r()-.5)*.5;t.quadraticCurveTo(o+Math.cos(a+l)*s*.6,o+Math.sin(a+l)*s*.6,o+Math.cos(a)*s,o+Math.sin(a)*s),t.stroke()}return ao=new yo(n),ao.colorSpace=$r,ao.anisotropy=4,ao}var TE={pc:{seg:20,rings:[0,.35,.7,1]},phone:{seg:12,rings:[0,.5,1]}};function*gp(e,n,{phone:t=It}={}){if(!e.length)return null;let{seg:r,rings:o}=TE[t?"phone":"pc"],i=1+r*(o.length-1),a=new Float32Array(e.length*i*3),s=new Float32Array(e.length*i*2),l=new Float32Array(e.length*i*3),c=[];for(let[g,S]of e.entries()){Ot()&&(yield"the trees' feet");let p=pp(S.kind,S.width,S.seed),m=hp[p.litter],x=g*i,E=(_,M,T,A,v)=>{a.set([M,n(M,T)+Mr.lift,T],(x+_)*3),s.set([A,v],(x+_)*2),l.set(m,(x+_)*3)};E(0,S.x,S.z,.5,.5);for(let _=1;_<o.length;_++)for(let M=0;M<r;M++){let T=M/r*Math.PI*2,A=o[_]*p.r;E(1+(_-1)*r+M,S.x+Math.cos(T)*A,S.z+Math.sin(T)*A,.5+Math.cos(T+p.turn)*o[_]*.5,.5+Math.sin(T+p.turn)*o[_]*.5)}for(let _=0;_<r;_++)c.push(x,x+1+(_+1)%r,x+1+_);for(let _=1;_<o.length-1;_++){let M=x+1+(_-1)*r,T=M+r;for(let A=0;A<r;A++){let v=(A+1)%r;c.push(M+A,M+v,T+A,T+A,M+v,T+v)}}}let f=new Mt;f.setAttribute("position",new Ue(a,3)),f.setAttribute("uv",new Ue(s,2)),f.setAttribute("color",new Ue(l,3)),f.setIndex(c),yield*mp(f);let u=f.attributes.normal;for(let g=0;g<u.count;g++)u.getY(g)<0&&u.setXYZ(g,-u.getX(g),-u.getY(g),-u.getZ(g));let d=Qn(jl(new Rn({map:bE(),vertexColors:!0,transparent:!0,depthWrite:!1}),Ut.wear),"ground"),h=new Pt(f,d);return h.name="tree feet",h.renderOrder=-10+Ut.wear,h.receiveShadow=!0,h}var Tr=null,xp=typeof fetch=="function"&&typeof location<"u"&&/^https?:$/.test(location.protocol)?fetch("/api/bakes").then(e=>e.ok?e.json():null).then(e=>{Tr=Mf(e)}).catch(()=>{}):Promise.resolve();function u3(){return!!Tr}function Qi(e,n=!1){let t=r=>n?r.slice():r;return{attributes:Object.entries(e.attributes).map(([r,o])=>[r,t(o.array),o.itemSize,!!o.normalized]),index:e.index?t(e.index.array):null,groups:e.groups.map(r=>({...r})),drawRange:[e.drawRange.start,e.drawRange.count],sphere:!!e.boundingSphere,box:!!e.boundingBox}}function oc(e){let n=new Mt;for(let[t,r,o,i]of e.attributes)n.setAttribute(t,new Ue(r,o,i));e.index&&n.setIndex(new Ue(e.index,1));for(let t of e.groups??[])n.addGroup(t.start,t.count,t.materialIndex);return e.drawRange&&n.setDrawRange(e.drawRange[0],e.drawRange[1]),e.box&&n.computeBoundingBox(),e.sphere&&n.computeBoundingSphere(),n}var Sp=e=>e?.isBufferGeometry?Qi(e):e,wE=e=>Gr(e??null,{as:Sp});function ji(e){if(e===null||typeof e!="object")return e;if(ArrayBuffer.isView(e))return e.slice();if(Array.isArray(e))return e.map(ji);let n={};for(let[t,r]of Object.entries(e))n[t]=ji(r);return n}var Vo=class{constructor(n,t=new Map){this.key=n,this.kept=t,this.used=new Map,this.made=new Map,this.hits=0,this.misses=0,this.first=!1,this.ms=0}partKey(n,t){return`${n}:${wE(t)}`}*partKeySteps(n,t){let r=performance.now(),o=yield*xf(t??null,{as:Sp});return this.ms+=performance.now()-r,`${n}:${o}`}take(n){let t=this.used.get(n)??this.made.get(n)??this.kept.get(n);if(t!==void 0)return this.made.has(n)||this.used.set(n,t),ji(t)}has(n,t){let r=this.partKey(n,t);return this.made.has(r)||this.used.has(r)||this.kept.has(r)}geometry(n,t,r,{keep:o=null}={}){let i=performance.now(),a=this.partKey(n,t),s=this.take(a);if(this.ms+=performance.now()-i,s)return this.hits++,oc(s);let l=r();if(this.misses++,o&&!o())return l;let c=performance.now();return this.made.set(a,Qi(l,!0)),this.ms+=performance.now()-c,l}find(n,t){let r=performance.now(),o=this.partKey(n,t);return this.ms+=performance.now()-r,this.findAt(o)}findAt(n){let t=performance.now(),r=this.take(n);return this.ms+=performance.now()-t,r!==void 0&&this.hits++,r}keep(n,t,r){this.keepAt(this.partKey(n,t),r)}keepAt(n,t){if(t==null)return;let r=performance.now();this.made.set(n,ji(t)),this.ms+=performance.now()-r,this.misses++}get changed(){return this.made.size>0}entries(){return new Map([...this.used,...this.made])}bytes(){return Sf(this.entries())}summary(){return{hits:this.hits,misses:this.misses,ms:Math.round(this.ms)}}};async function ic(e,n,t="holes"){await xp;let r=Tr?.[t]&&n?Oa(Tr[t],e,n):null;if(!r)return null;try{let o=await fetch(`/api/bakes/${r}`);return o.ok?new Vo(r,Ef(await o.arrayBuffer())):new Vo(r)}catch(o){return console.warn("Couldn't read the kept hole; building it afresh:",o?.message??o),new Vo(r)}}function d3(e,n){return Tr&&n?Oa(Tr.holes,e,n):null}async function h3(){if(await xp,!Tr)return null;try{let e=await fetch("/api/bakes?names=1");if(!e.ok)return null;let n=await e.json();return Array.isArray(n?.names)?new Set(n.names):null}catch{return null}}var _p=!1,br=null,rc=typeof Worker>"u",AE=1,so=new Map;function RE(){if(rc)return null;if(br)return br;try{br=new Worker(new URL("../bakeworker.js",import.meta.url),{type:"module"})}catch{return rc=!0,null}return br.onmessage=({data:e})=>{let n=so.get(e.id);so.delete(e.id),n?.(e)},br.onerror=()=>{rc=!0,br=null;for(let e of so.values())e({error:"the worker stopped"});so.clear()},br}function Ep(e,n=new Set){if(!e||typeof e!="object")return n;if(ArrayBuffer.isView(e))return e.buffer instanceof ArrayBuffer&&n.add(e.buffer),n;for(let t of e instanceof Map?e.values():Object.values(e))Ep(t,n);return n}var yE=(e,n=!1)=>`/api/bakes/${e}${n?"?first=1":""}`;async function Mp(e){if(!e?.changed)return 0;let n=r=>(_p||console.warn("Couldn't keep the hole for next time:",r?.message??r),_p=!0,0),t=RE();if(t){let r=e.entries(),o=AE++,i=new Promise(s=>so.set(o,s));try{t.postMessage({id:o,key:e.key,first:e.first,entries:r,back:CE},[...Ep(r)])}catch(s){return so.delete(o),n(s)}let a=await i;return a.error?n(new Error(a.error)):a.data?vp(e,a.data,n):a.bytes}return vp(e,e.bytes(),n)}var CE=typeof window<"u"&&!!window.pocket;async function vp(e,n,t){try{let r=await fetch(yE(e.key,e.first),{method:"PUT",headers:{"Content-Type":"application/octet-stream"},body:new Blob([n])});if(!r.ok)throw new Error(`the server said ${r.status}`);return n.byteLength}catch(r){return t(r)}}function p3(e,n={}){if(!e)return null;try{return Gr({site:e,...n})}catch{return null}}function bp(e,n,t,r,o){let i=Math.max(0,Math.floor(o));if(!i||t<=2*i||r<=2*i)return n;let a=e===n?e.slice():e,s=new Int32Array(t*r);for(let l=0;l<r;l++){let c=l*t,f=0;for(let u=0;u<2*i;u++)a[(c+u)*4+3]>=200&&f++;for(let u=i;u<t-i;u++)a[(c+u+i)*4+3]>=200&&f++,s[c+u]=f,a[(c+u-i)*4+3]>=200&&f--}for(let l=i;l<r-i;l++)for(let c=i;c<t-i;c++){let f=(l*t+c)*4;if(a[f+3]>16)continue;let u=0;for(let S=-i;S<=i;S++)u+=s[(l+S)*t+c];if(!u)continue;let d=0,h=0,g=0;for(let S=-i;S<=i;S++)for(let p=-i;p<=i;p++){let m=((l+S)*t+(c+p))*4;a[m+3]<200||(d+=a[m],h+=a[m+1],g+=a[m+2])}n[f]=d/u,n[f+1]=h/u,n[f+2]=g/u,n[f+3]=32}return n}var Wo={near:3.5,close:6,apart:.36,out:1.06,radius:[.42,.58],droop:.3,wave:.3,up:.4,under:-.6,over:1,fresh:.3,freshTint:[1,1,.74]},Gn=6;function Tp(e,n,t,r=Wo,o=null){let i;if(o?.spots){i=o.spots;for(let x=0;x<o.taken;x++)n()}else{let x=0;i=PE(e,o?()=>(x++,n()):n,r),o&&Object.assign(o,{spots:i,taken:x,kept:new Map})}let a=o?.kept.get(t);if(a||(a=LE(i,t,r),o?.kept.set(t,a)),!a.length)return null;let s=[],l=[],c=[],f=[],u=[],d=new J,h=new J,g=new J,S=new J,p=new J;for(let{at:x,dir:E,r:_}of a){let M=_*(r.radius[0]+n()*(r.radius[1]-r.radius[0])),T=n()*Math.PI*2,A=.86+n()*.14;d.set(E[0],E[1]+r.up,E[2]).normalize(),h.set(0,1,0),Math.abs(d.y)>.92&&h.set(1,0,0),h.cross(d).normalize(),g.crossVectors(d,h);let v=s.length/3;s.push(x[0],x[1],x[2]),l.push(d.x,d.y,d.z),c.push(.5,.5);let w=((v+1)*2654435761>>>0)/4294967296<(r.fresh??0),[y,P,D]=w?r.freshTint:[A,A,A];f.push(y,P,D);for(let N=0;N<Gn;N++){let L=T+N/Gn*Math.PI*2,[H,B]=[Math.cos(L),Math.sin(L)],I=r.droop*M*(1+(N%2?r.wave:-r.wave));S.set(x[0],x[1],x[2]).addScaledVector(h,H*M).addScaledVector(g,B*M).addScaledVector(d,-I),p.copy(d).addScaledVector(h,H*.6).addScaledVector(g,B*.6).normalize(),s.push(S.x,S.y,S.z),l.push(p.x,p.y,p.z),c.push(.5+.5*H,.5+.5*B),f.push(y*.9,P*.9,D*.9),u.push(v,v+1+N,v+1+(N+1)%Gn)}}let m=new Mt;return m.setAttribute("position",new Ue(new Float32Array(s),3)),m.setAttribute("normal",new Ue(new Float32Array(l),3)),m.setAttribute("uv",new Ue(new Float32Array(c),2)),m.setAttribute("color",new Ue(new Float32Array(f),3)),m.setIndex(u),m}function PE(e,n,t){let r=[];for(let[o,i,a,s]of e){let l=Math.max(12,Math.round(s*s*10));for(let c=0;c<l;c++){let f=t.under+((t.over??1)-t.under)*((c+n())/l),u=c*2.39996+n()*.8,d=Math.sqrt(Math.max(0,1-f*f)),h=[d*Math.cos(u),f,d*Math.sin(u)],g=[o+h[0]*s*t.out,i+h[1]*s*t.out,a+h[2]*s*t.out];e.some(([S,p,m,x])=>(S!==o||p!==i||m!==a)&&DE(g[0]-S,g[1]-p,g[2]-m,x*1.02))||r.push({at:g,dir:h,r:s,pick:n()})}}return r.sort((o,i)=>o.pick-i.pick),r}function LE(e,n,t){let r=[];for(let o of e){if(r.length>=n)break;r.every(i=>IE(i.at[0]-o.at[0],i.at[1]-o.at[1],i.at[2]-o.at[2],t.apart*Math.min(i.r,o.r)))&&r.push(o)}return r}var wp=(e,n,t,r)=>{if(e!==e||n!==n||t!==t||!(r>1e-280))return!1;let o=r*(1+1e-9);return e>o||e<-o||n>o||n<-o||t>o||t<-o},DE=(e,n,t,r)=>!wp(e,n,t,r)&&Math.hypot(e,n,t)<r,IE=(e,n,t,r)=>wp(e,n,t,r)||Math.hypot(e,n,t)>=r;var ac=(e,n=1)=>`rgb(${e*.42*n|0},${e*.7*n|0},${e*.3*n|0})`,Ap=e=>`rgb(${e*.6|0},${Math.min(255,e*.95)|0},${e*.42|0})`,Ji=(e,n=0)=>`rgb(${e*(.38-n*.08)|0},${e*.7|0},${e*(.3+n*.22)|0})`,UE={leaves:26,len:[34,50],wide:.44,spines:4,spine:.3,berries:4,berry:4.4},NE={leaves:46,len:[17,27],lobes:3},FE={sprays:7,leaves:7,len:[24,34],wide:.3},OE={twigs:9,needles:30,len:[7,11]},HE={tufts:11,needles:22,len:[26,40]},BE={sprays:6,rosettes:9,needles:9,len:[7,10],cones:3};function Xo(e,n,t,r,o,i){let a=[];for(let s=0;s<e;s++){let l=t()*Math.PI*2,c=n*r*Math.sqrt(t());a.push([n/2+Math.cos(l)*c,n/2+Math.sin(l)*c,t()*Math.PI*2,o+t()*(i-o)])}return a.sort((s,l)=>s[3]-l[3])}function GE(e,n,t,{dilate:r}){let o=UE,i=(s,l,c,f,u)=>{let d=f*o.wide;e.save(),e.translate(s,l),e.rotate(c);let h=S=>{let p=[];for(let m=0;m<=o.spines;m++){let x=(m+.5)/(o.spines+.5),E=Math.sin(Math.min(1,x*.98)*Math.PI)*.9+.1;p.push([f*(x-.5/(o.spines+.5))*.94,S*d*E*(1-o.spine)]),p.push([f*x*.94,S*d*E*(1+o.spine)])}return p},g=()=>{e.beginPath(),e.moveTo(0,0);for(let[S,p]of h(1))e.lineTo(S,p);e.lineTo(f,0);for(let[S,p]of h(-1).reverse())e.lineTo(S,p);e.closePath()};e.save(),e.globalCompositeOperation="source-atop",e.translate(f*.05,f*.06),g(),e.fillStyle="rgba(10,22,10,0.3)",e.fill(),e.restore(),g(),e.fillStyle=ac(u,.9),e.fill(),e.save(),e.globalCompositeOperation="source-atop",e.fillStyle=`rgba(${Math.min(255,u*1.25)|0},${Math.min(255,u*1.5)|0},${Math.min(255,u*1.05)|0},0.4)`,e.beginPath(),e.ellipse(f*.5,-d*.3,f*.3,d*.16,0,0,Math.PI*2),e.fill(),e.strokeStyle=`rgba(${u*.9|0},${Math.min(255,u*1.15)|0},${u*.5|0},0.9)`,e.lineWidth=Math.max(.6,f*.028),e.beginPath(),e.moveTo(f*.04,0),e.lineTo(f*.95,0),e.stroke(),e.restore(),e.restore()},a=Xo(o.leaves,n,t,.36,92,168);for(let[s,l,c,f]of a)i(s,l,c,o.len[0]+t()*(o.len[1]-o.len[0]),f);for(let s=0;s<o.berries;s++){let l=t()*Math.PI*2,c=n*.3*Math.sqrt(t()),f=n/2+Math.cos(l)*c,u=n/2+Math.sin(l)*c,d=3+Math.floor(t()*3);for(let h=0;h<d;h++){let g=f+(t()-.5)*o.berry*2.4,S=u+(t()-.5)*o.berry*2.4,p=o.berry*(.8+t()*.35);e.fillStyle="rgb(150,14,18)",e.beginPath(),e.arc(g+p*.12,S+p*.14,p,0,Math.PI*2),e.fill(),e.fillStyle="rgb(255,52,40)",e.beginPath(),e.arc(g,S,p*.88,0,Math.PI*2),e.fill(),e.fillStyle="rgba(255,225,215,0.85)",e.beginPath(),e.arc(g-p*.3,S-p*.32,p*.26,0,Math.PI*2),e.fill()}}r(e,2)}function kE(e,n,t,{dilate:r}){let o=NE,i=(a,s,l,c,f)=>{e.save(),e.translate(a,s),e.rotate(l);let u=o.lobes+Math.floor(t()*2),d=()=>{e.beginPath(),e.moveTo(0,0);let h=44;for(let g=0;g<=h;g++){let S=-1+2*g/h,p=S*1.95,m=Math.pow(Math.abs(Math.cos(S*u*Math.PI*.5)),.55),x=c*(.34+.66*m)*(.62+.38*Math.cos(p*.5));e.lineTo(c*.18+Math.cos(p)*x*.82,Math.sin(p)*x*.82)}e.closePath()};e.save(),e.globalCompositeOperation="source-atop",e.translate(c*.06,c*.07),d(),e.fillStyle="rgba(18,30,12,0.24)",e.fill(),e.restore(),d(),e.fillStyle=ac(f),e.fill(),e.save(),e.translate(c*.3,0),e.scale(.55,.5),e.translate(-c*.18,0),d(),e.fillStyle=Ap(f),e.fill(),e.restore(),e.strokeStyle=`rgba(${f*.75|0},${Math.min(255,f)|0},${f*.35|0},0.8)`,e.lineWidth=Math.max(.5,c*.035),e.beginPath(),e.moveTo(-c*.12,0),e.lineTo(c*.78,0),e.stroke(),e.restore()};for(let[a,s,l,c]of Xo(o.leaves,n,t,.39,100,178))i(a,s,l,o.len[0]+t()*(o.len[1]-o.len[0]),c);r(e,1)}function zE(e,n,t,{dilate:r}){let o=FE,i=(s,l,c,f,u)=>{let d=f*o.wide;e.save(),e.translate(s,l),e.rotate(c);let h=()=>{e.beginPath(),e.moveTo(0,0);let g=16;for(let S=1;S<=g;S++)e.lineTo(S/g*f,d*Math.pow(Math.sin(S/g*Math.PI),.8)*(1-.25*(S/g)));for(let S=g;S>=0;S--)e.lineTo(S/g*f,-d*Math.pow(Math.sin(S/g*Math.PI),.8)*(1-.25*(S/g)));e.closePath()};e.save(),e.globalCompositeOperation="source-atop",e.translate(f*.05,f*.06),h(),e.fillStyle="rgba(18,30,12,0.22)",e.fill(),e.restore(),h(),e.fillStyle=ac(u),e.fill(),e.save(),e.translate(f*.15,0),e.scale(.7,.55),h(),e.fillStyle=Ap(u),e.fill(),e.restore(),e.save(),e.globalCompositeOperation="source-atop",e.strokeStyle=`rgba(${u*.34|0},${u*.56|0},${u*.24|0},0.5)`,e.lineWidth=Math.max(.35,f*.014),e.beginPath();for(let g=1;g<=7;g++){let S=g/8.5;for(let p of[-1,1])e.moveTo(f*S,0),e.lineTo(f*(S+.1),p*d*.9*Math.sin((S+.1)*Math.PI))}e.stroke(),e.strokeStyle=`rgba(${u*.78|0},${Math.min(255,u*1.02)|0},${u*.36|0},0.85)`,e.lineWidth=Math.max(.5,f*.024),e.beginPath(),e.moveTo(0,0),e.lineTo(f*.95,0),e.stroke(),e.restore(),e.restore()},a=Xo(o.sprays,n,t,.2,100,172);for(let[s,l,c,f]of a){let u=n*(.26+t()*.1);e.strokeStyle="rgb(92,74,52)",e.lineWidth=1.4,e.beginPath(),e.moveTo(s,l),e.lineTo(s+Math.cos(c)*u,l+Math.sin(c)*u),e.stroke();for(let d=o.leaves-1;d>=0;d--){let h=(d+.6)/o.leaves,g=d%2?1:-1,S=(o.len[0]+t()*(o.len[1]-o.len[0]))*(1-.3*h);i(s+Math.cos(c)*u*h,l+Math.sin(c)*u*h,c+g*(.75+t()*.2)*(d===o.leaves-1?.15:1),S,f*(.92+t()*.16))}}r(e,2)}function VE(e,n,t,{dilate:r}){let o=OE,i=[];for(let a=0;a<o.twigs;a++)i.push([n*(.16+.68*((a+t()*.6)/o.twigs)),n*(.14+t()*.2),Math.PI/2+(t()-.5)*.5,n*(.42+t()*.22),78+t()*62]);i.sort((a,s)=>a[4]-s[4]);for(let[a,s,l,c,f]of i){e.strokeStyle="rgb(84,62,40)",e.lineWidth=1.6,e.beginPath(),e.moveTo(a,s),e.lineTo(a+Math.cos(l)*c,s+Math.sin(l)*c),e.stroke();for(let u=0;u<=o.needles;u++){let d=u/o.needles,h=a+Math.cos(l)*c*d,g=s+Math.sin(l)*c*d,S=(o.len[0]+t()*(o.len[1]-o.len[0]))*(1-.35*d);for(let p of[-1,1]){let m=l+p*(1+t()*.45),x=f+(t()-.5)*34;e.strokeStyle=Ji(x,.5),e.lineWidth=2.2,e.beginPath(),e.moveTo(h,g),e.lineTo(h+Math.cos(m)*S,g+Math.sin(m)*S),e.stroke()}}e.strokeStyle=Ji(f+70,.2),e.lineWidth=3,e.beginPath(),e.moveTo(a+Math.cos(l)*c*.94,s+Math.sin(l)*c*.94),e.lineTo(a+Math.cos(l)*c*1.04,s+Math.sin(l)*c*1.04),e.stroke()}r(e,1)}function WE(e,n,t,{dilate:r}){let o=HE;for(let[i,a,s,l]of Xo(o.tufts,n,t,.33,86,150)){e.strokeStyle="rgb(120,84,52)",e.lineWidth=1.8,e.beginPath(),e.moveTo(i,a),e.lineTo(i-Math.cos(s)*16,a-Math.sin(s)*16),e.stroke();for(let c=0;c<o.needles;c++){let f=s+(t()-.5)*3.6,u=o.len[0]+t()*(o.len[1]-o.len[0]),d=l+(t()-.5)*40;e.strokeStyle=Ji(d,1),e.lineWidth=1.9,e.beginPath(),e.moveTo(i,a),e.quadraticCurveTo(i+Math.cos(f)*u*.5+(t()-.5)*4,a+Math.sin(f)*u*.5+(t()-.5)*4,i+Math.cos(f)*u,a+Math.sin(f)*u),e.stroke()}}r(e,1)}function XE(e,n,t,{dilate:r}){let o=BE,i=[];for(let[a,s,l,c]of Xo(o.sprays,n,t,.12,84,140)){let f=n*(.3+t()*.1);e.strokeStyle="rgb(96,72,50)",e.lineWidth=2,e.beginPath(),e.moveTo(a,s),e.lineTo(a+Math.cos(l)*f,s+Math.sin(l)*f),e.stroke();for(let u=0;u<o.rosettes;u++){let d=(u+.7)/o.rosettes,h=u%2?1:-1,g=(6+t()*9)*(1-.4*d),S=a+Math.cos(l)*f*d+Math.cos(l+h*1.25)*g,p=s+Math.sin(l)*f*d+Math.sin(l+h*1.25)*g;e.strokeStyle="rgb(96,72,50)",e.lineWidth=1.1,e.beginPath(),e.moveTo(a+Math.cos(l)*f*d,s+Math.sin(l)*f*d),e.lineTo(S,p),e.stroke();let m=c+(t()-.5)*36;for(let x=0;x<o.needles;x++){let E=x/o.needles*Math.PI*2+t()*.5,_=o.len[0]+t()*(o.len[1]-o.len[0]);e.strokeStyle=Ji(m+(t()-.5)*24,.85),e.lineWidth=1.8,e.beginPath(),e.moveTo(S,p),e.lineTo(S+Math.cos(E)*_,p+Math.sin(E)*_),e.stroke()}i.length<o.cones&&t()<.1&&i.push([S,p])}}for(let[a,s]of i){e.fillStyle="rgb(150,160,120)",e.beginPath(),e.ellipse(a,s-9,6.5,10,0,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(96,104,72,0.9)",e.lineWidth=.9;for(let l=-2;l<=2;l++)e.beginPath(),e.moveTo(a-6,s-9+l*3.4),e.lineTo(a+6,s-9+l*3.4),e.stroke()}r(e,1)}var wr={holly:{paint:GE,seed:53,needles:!1},hawthorn:{paint:kE,seed:59,needles:!1},beech:{paint:zE,seed:61,needles:!1},spruce:{paint:VE,seed:71,needles:!0},scots:{paint:WE,seed:73,needles:!0},cedar:{paint:XE,seed:79,needles:!0}};var $o={samples:64,cover:.85,seen:.12,planes:3,size:2.1,tiles:2,tile:3,shade:.55,buried:.8},sc=new Map;function $E(e){if(!sc.has(e)){let n=[];for(let t=0;t<e;t++){let r=1-2*(t+.5)/e,o=Math.sqrt(1-r*r),i=t*2.399963229728653;n.push([Math.cos(i)*o,r,Math.sin(i)*o])}sc.set(e,n)}return sc.get(e)}function KE(e,n,t,r){let o=t[3]*r,i=e[0]-t[0],a=e[1]-t[1],s=e[2]-t[2],l=i*n[0]+a*n[1]+s*n[2],c=i*i+a*a+s*s-o*o;return c<=0?!0:l<0&&l*l-c>0}function YE(e,n=$o){let t=$E(n.samples);return e.map((r,o)=>{let i=0;for(let a of t){let s=[r[0]+a[0]*r[3],r[1]+a[1]*r[3],r[2]+a[2]*r[3]],l=!1;for(let c=0;c<e.length&&!l;c++)c!==o&&KE(s,a,e[c],n.cover)&&(l=!0);l||i++}return i/t.length})}function Rp(e,n=$o){let t=YE(e,n),r=[],o=[];return t.forEach((i,a)=>(i>=n.seen?r:o).push(a)),{seen:r,heart:o,shares:t}}function yp(e,n,t,r,o,i=$o){for(let a=0;a<e.length;a++){if(a===n)continue;let s=e[a],l=s[3]*i.buried,c=t-s[0],f=r-s[1],u=o-s[2];if(c*c+f*f+u*u<l*l)return!0}return!1}var Ko=Object.freeze({cut:.45,most:8,fuller:1,from:64,massAt:8});function qE(e,n,t,r,o,i,a=Ko.cut){let s=a*255,l=0;for(let c=r;c<r+i;c++){let f=(c*n+t)*4+3;for(let u=0;u<o;u++,f+=4)e[f]>=s&&l++}return l/(o*i)}function ZE(e,n,t=Ko){if(t.fuller===1||e<=0)return e;let r=Math.min(1,Math.max(0,Math.log2(t.from/n)/Math.log2(t.from/t.massAt)));return Math.pow(e,1+(t.fuller-1)*r)}function jE(e,n,t,r){let o=r.cut*255;if(t<=0)return 1;let i=Math.max(1,Math.round(t*n)),a=0,s=255;for(;s>0&&(a+=e[s],!(a>=i));s--);return s<=0?r.most:Math.min(r.most,Math.max(1,o/s))}function Cp(e,n,t,r=1,o=1,i=Ko){let a=[{data:e,width:n,height:t}],s=[],[l,c]=[n/r,t/o];for(let S=0;S<o;S++)for(let p=0;p<r;p++)s.push(qE(e,n,p*l,S*c,l,c,i.cut));let f=e,[u,d]=[n,t],h=1,g=new Uint32Array(256);for(;u>1||d>1;){let[S,p]=[Math.max(1,u>>1),Math.max(1,d>>1)],[m,x]=[u>1?1:0,d>1?1:0],E=new Uint8Array(S*p*4);for(let A=0;A<p;A++){let v=(A<<x)*u*4,w=((A<<x)+x)*u*4;for(let y=0;y<S;y++){let P=(y<<m)*4,D=P+m*4,N=(A*S+y)*4;for(let L=0;L<4;L++)E[N+L]=f[v+P+L]+f[v+D+L]+f[w+P+L]+f[w+D+L]+2>>2}}let _=new Uint8Array(E),[M,T]=[S/r,p/o];if(M>=1&&T>=1){let A=0;for(let v=0;v<o;v++)for(let w=0;w<r;w++){g.fill(0);for(let P=v*T;P<(v+1)*T;P++)for(let D=w*M;D<(w+1)*M;D++)g[E[(P*S+D)*4+3]]++;let y=jE(g,M*T,ZE(s[v*r+w],M,i),i);if(A+=y,y>1)for(let P=v*T;P<(v+1)*T;P++)for(let D=w*M;D<(w+1)*M;D++)_[(P*S+D)*4+3]=Math.min(255,Math.round(E[(P*S+D)*4+3]*y))}h=A/(r*o)}else if(h>1)for(let A=3;A<_.length;A+=4)_[A]=Math.min(255,Math.round(E[A]*h));a.push({data:_,width:S,height:p}),f=E,[u,d]=[S,p]}return a}var nt=e=>Number(e).toFixed(3),Zo=bl.bark,xn=bl.leaves;function He(e){return()=>{e|=0,e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function Yp(e,n,t){let r=e.attributes.position,o=qp(),i=new Map;for(let a=0;a<r.count;a++){let s=o(r.getX(a),r.getY(a),r.getZ(a));i.has(s)||i.set(s,[(t()-.5)*n,(t()-.5)*n,(t()-.5)*n]);let[l,c,f]=i.get(s);r.setXYZ(a,r.getX(a)+l,r.getY(a)+c,r.getZ(a)+f)}return e.computeVertexNormals(),e}function QE(e,n){let t=e.attributes.position,r=qp(),o=new Set;for(let i=0;i<t.count;i++){let a=r(t.getX(i),t.getY(i),t.getZ(i));o.has(a)||(o.add(a),n(),n(),n())}}function qp(){let e=new Map;return(n,t,r)=>{let o=e.get(n);o||e.set(n,o=new Map);let i=o.get(t);i||o.set(t,i=new Map);let a=i.get(r);return a===void 0&&i.set(r,a=`${n.toFixed(3)},${t.toFixed(3)},${r.toFixed(3)}`),a}}function JE(e,n,t,r=12,o=!1){let i=(o?[[.12,-n*.28],[e,-n*.46],[e*.45,n*.06],[.001,n*.5]]:[[.12,-n*.28],[e*.45,-n*.4],[e*.88,-n*.5],[e,-n*.46],[e*.62,-n*.1],[e*.3,n*.22],[.001,n*.5]]).map(([c,f])=>new et(c,f)),a=new Xs(i,r).toNonIndexed(),s=Array.from({length:r+1},()=>.8+t()*.35);s[r]=s[0];let l=a.attributes.position;for(let c=0;c<l.count;c++){let f=l.getX(c),u=l.getZ(c),h=(Math.atan2(f,u)+Math.PI*2)%(Math.PI*2)/(Math.PI*2)*r,g=Math.floor(h),S=h-g,p=s[g]*(1-S)+s[(g+1)%r]*S,m=Math.min(1,Math.hypot(f,u)/e),x=1+(p-1)*m;l.setXYZ(c,f*x,l.getY(c)-(p-1)*m*n*.25,u*x)}return a.computeVertexNormals(),a}function uc(e,n,t=12,r=!1){let o=We(e.map(([l,c,f,u,d])=>{let h=JE(l,c,n,t,r);h.scale(.88+n()*.24,1,.88+n()*.24),h.rotateY(n()*Math.PI),h.translate(u,f,d),Yp(h,.25,n),h.deleteAttribute("normal"),h.deleteAttribute("uv");let g=tc(h,.001);return g.computeVertexNormals(),g.toNonIndexed()})),i=dn(o,e.length*3,n,{low:1,high:10}),a=i.attributes.normal,s=i.attributes.color;for(let l=0;l<s.count;l++){let c=1-eM*Math.max(0,-a.getY(l));s.setXYZ(l,s.getX(l)*c,s.getY(l)*c,s.getZ(l)*c)}return i}var eM=.45,Zp=.75;function fa(e,n,t=!0,r=2,o=null,i=r){let a=We(e.map(([s,l,c,f])=>{let u=new yi(f,r),d=[.85+n()*.3,.8+n()*.3,.85+n()*.3];u.scale(...d);let h=i!==r?(QE(new yi(f,i),n),He(Math.round((s*31+l*17+c*13+f*7)*1e3)>>>0)):n,g=u.attributes.position;for(let p=0;p<g.count;p++)g.getY(p)<0&&g.setY(p,g.getY(p)*Zp);if(o&&u.scale(o.across,o.up,o.across),u.translate(s,l,c),Yp(u,.35,h),!t)return u;u.deleteAttribute("normal"),u.deleteAttribute("uv");let S=tc(u,.001);return S.computeVertexNormals(),S.toNonIndexed()}));return nM(dn(a,e.length,n,{low:3,high:8}),e)}var tM=.8;function nM(e,n,t=tM){let r=e.attributes.normal;if(!r||n.length<2||t<=0)return e;let o=e.attributes.position,[i,a,s,l]=[0,0,0,0];for(let[u,d,h,g]of n){let S=g*g*g;i+=u*S,a+=d*S,s+=h*S,l+=S}let c=new J,f=new J;for(let u=0;u<o.count;u++)c.set(o.getX(u)-i/l,o.getY(u)-a/l,o.getZ(u)-s/l).normalize(),f.set(r.getX(u),r.getY(u),r.getZ(u)).lerp(c,t).normalize(),r.setXYZ(u,f.x,f.y,f.z);return e}function jp(e,n){return Qp(Ac(e,n),e.width,e.height)}function Ac(e,n){let{width:t,height:r}=e,o=e.getContext("2d").getImageData(0,0,t,r).data,[i,a,s]=oM(o,n),l=new Uint8Array(t*r*4);for(let c=0;c<r;c++){let f=(r-1-c)*t*4,u=c*t*4;for(let d=0;d<t*4;d+=4){let h=o[f+d+3],g=h>=rM;l[u+d]=g?o[f+d]:i,l[u+d+1]=g?o[f+d+1]:a,l[u+d+2]=g?o[f+d+2]:s,l[u+d+3]=h}}return l}function Qp(e,n,t,r=null){let o=new qn(e,n,t,rn);return o.colorSpace=$r,o.magFilter=Et,o.minFilter=Zt,o.generateMipmaps=!r,r&&(o.userData.cells=r,o.mipmaps=Jp(e,n,t,r)),o.anisotropy=4,o.needsUpdate=!0,o}var Jp=(e,n,t,[r,o])=>Cp(e,n,t,r,o,{...Ko,cut:ya}),rM=8;function oM(e,n){let t=0,r=0,o=0,i=0;for(let a=0;a<e.length;a+=4)e[a+3]<200||(t+=e[a],r+=e[a+1],o+=e[a+2],i++);return i?[Math.round(t/i),Math.round(r/i),Math.round(o/i)]:n}function em(e,n="cards",t=[1,1]){let r=new Rn({side:qt,alphaTest:.45,...e}),o=`#define LEAF_GRID vec2(${(14*t[0]).toFixed(1)}, ${(14*t[1]).toFixed(1)})`;r.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
  normal = normalize( vNormal );`),Pe&&(a.fragmentShader=sM(a.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        ${tm}`),aM),It||(a.fragmentShader=a.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
${lM}`).replace("#include <common>",`#include <common>
${o}`))),t[0]>1&&ec(a,t[0],t[1])};let i=t[0]>1?"-tiles2":"";return r.customProgramCacheKey=()=>(Pe?`foliage-v7-close-${t[0]}x${t[1]}${It?"-p":""}`:"foliage-v1")+i,Qn(r,n),cn(r,"foliage",{kind:n,high:Pe,grid:t})}var iM=.07,tm=It?"float fNear = 0.0;":`float fNear = 1.0 - smoothstep(${nt(xn.full)}, ${nt(xn.fade)}, length(vViewPosition));`,aM=`
		{
			float fBack = max( dot( -geometryViewDir, directLight.direction ), 0.0 );
			float fLobe = fBack * fBack;
			fLobe *= fLobe;
			reflectedLight.directDiffuse += diffuseColor.rgb * vec3( 1.0, 1.0, 0.8 ) * directLight.color * ( ( ${nt(iM)} + ${nt(xn.through)} * fNear ) * fLobe );
			if ( fNear > 0.0 ) {
				// The sun on the leaf's back comes through it; and a waxy glint.
				float fThrough = max( -dot( normal, directLight.direction ), 0.0 );
				float fGlint = pow( max( dot( reflect( -directLight.direction, normal ), geometryViewDir ), 0.0 ), 36.0 );
				reflectedLight.directDiffuse += directLight.color * fNear * ( diffuseColor.rgb * vec3( 1.0, 1.0, 0.75 ) * ${nt(xn.behind)} * fThrough + mix( diffuseColor.rgb, vec3( 1.0 ), 0.4 ) * ${nt(xn.glint)} * fGlint );
			}
		}`,Pp=!1;function sM(e,n){let t=Le.lights_fragment_begin,r="RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );",o=t.indexOf("DirectionalLight directionalLight;"),i=o<0?-1:t.indexOf(r,o);if(i<0)return Pp||console.warn("Light through the leaves: three.js's lighting isn't as expected; none."),Pp=!0,e;let a=i+r.length;return e.replace("#include <lights_fragment_begin>",`${t.slice(0,a)}
${n}${t.slice(a)}`)}var lM=`#ifdef USE_MAP
        {
          ${tm}
          // (Gone where a leaf's patch is smaller than a few pixels, where
          // it was only sparkle that changed every frame.)
          float fSmall = 1.0 - smoothstep(0.25, 0.5, length(fwidth(vMapUv * LEAF_GRID)));
          if (fNear * fSmall > 0.0) {
            vec2 fCell = floor(vMapUv * LEAF_GRID);
            float fH = fract(sin(dot(fCell, vec2(12.9898, 78.233))) * 43758.5453);
            diffuseColor.rgb *= mix(vec3(1.0), vec3(1.0 - ${nt(xn.shade/2)} + ${nt(xn.shade)} * fH, 1.0 - ${nt(xn.shade/2.5)} + ${nt(xn.shade*.8)} * fH, 1.0 - ${nt(xn.shade/2)} + ${nt(xn.shade*.6)} * (1.0 - fH)), fNear * fSmall);
          }
        }
        #endif`,Sn=(yt?4:2)/(It?2:1);function qo(e,n,t,r,o,i,a,s){e.save(),e.translate(n,t),e.rotate(r);let l=22,c=()=>{e.beginPath(),e.moveTo(0,0);for(let f=1;f<=l;f++){let u=f/l,d=Math.sin(u*Math.PI),h=a?.7+.3*Math.max(0,Math.sin(u*a*Math.PI)):1;e.lineTo(u*o,i*d*h)}for(let f=l;f>=0;f--){let u=f/l,d=Math.sin(Math.max(u,.001)*Math.PI),h=a?.7+.3*Math.max(0,Math.sin(u*a*Math.PI)):1;e.lineTo(u*o,-i*d*h)}e.closePath()};e.save(),e.globalCompositeOperation="source-atop",e.translate(o*.05,o*.06),c(),e.fillStyle=`rgba(18,30,12,${dc.shade})`,e.fill(),e.restore(),c(),e.fillStyle=`rgb(${s*.42|0},${s*.7|0},${s*.3|0})`,e.fill(),e.fillStyle=`rgb(${s*.6|0},${s*.95|0},${s*.42|0})`,e.save(),e.translate(o*.14,0),e.scale(.66,.5),e.fill(),e.restore(),e.strokeStyle=`rgba(${Math.min(255,s*.75)|0},${Math.min(255,s)|0},${s*.35|0},0.8)`,e.lineWidth=Math.max(.45,o*.02),e.beginPath(),e.moveTo(o*.08,0),e.lineTo(o*.88,0),e.stroke(),e.globalCompositeOperation="source-atop",e.lineWidth=Math.max(.3,o*.011),e.beginPath();for(let f of dc.veins){let u=i*Math.sin(f*Math.PI)*.62;for(let d of[-1,1])e.moveTo(o*f,0),e.lineTo(o*(f+.11),d*u)}e.stroke(),e.restore()}var dc={shade:.22,veins:[.28,.46,.64]};function Lp(e,n){let t=nm,r=(i,a,s)=>{let c=u=>a*(u<t.widest?Math.pow(u/t.widest,1.35):Math.pow(Math.max(0,(1-u)/(1-t.widest)),.55)),f=()=>{e.beginPath(),e.moveTo(0,0);for(let u=1;u<=18;u++)e.lineTo(u/18*i,c(u/18));for(let u=18;u>=0;u--)e.lineTo(u/18*i,-c(u/18));e.closePath()};e.save(),e.globalCompositeOperation="source-atop",e.translate(i*.04,i*.05),f(),e.fillStyle=`rgba(18,30,12,${dc.shade})`,e.fill(),e.restore(),f(),e.fillStyle=`rgb(${s*.42|0},${s*.7|0},${s*.3|0})`,e.fill(),e.save(),e.translate(i*.16,0),e.scale(.72,.52),f(),e.fillStyle=`rgb(${s*.6|0},${s*.95|0},${s*.42|0})`,e.fill(),e.restore(),e.save(),e.globalCompositeOperation="source-atop",e.strokeStyle=`rgba(${Math.min(255,s*.78)|0},${Math.min(255,s*1.02)|0},${s*.36|0},0.85)`,e.lineWidth=Math.max(.5,i*.022),e.beginPath(),e.moveTo(0,0),e.lineTo(i*.94,0),e.stroke(),e.strokeStyle=`rgba(${s*.3|0},${s*.5|0},${s*.2|0},0.45)`,e.lineWidth=Math.max(.35,i*.011),e.beginPath();for(let u=0;u<t.ribs;u++){let d=.2+u/t.ribs*.68;for(let h of[-1,1])e.moveTo(i*d,0),e.lineTo(i*(d+.09),h*c(d+.09)*.86)}e.stroke(),e.restore()};return(i,a,s,l,c)=>{e.save(),e.translate(i,a),e.rotate(s),e.strokeStyle=`rgb(${c*.5|0},${c*.62|0},${c*.28|0})`,e.lineWidth=1.3,e.beginPath(),e.moveTo(0,0),e.lineTo(-l*.5,0),e.stroke();let f=t.leaflets[0]+Math.floor(n()*(t.leaflets[1]-t.leaflets[0]+1)),u=Array.from({length:f},(d,h)=>h).sort((d,h)=>Math.abs(h-(f-1)/2)-Math.abs(d-(f-1)/2));for(let d of u){let h=f>1?d/(f-1)*2-1:0,g=l*(1-t.shorter*h*h)*(.94+n()*.12);e.save(),e.rotate(h*t.fan+(n()-.5)*.08),r(g,g*t.wide,c*(1-.14*Math.abs(h))*(.95+n()*.1)),e.restore()}e.restore()}}var nm={hands:16,reach:[44,62],leaflets:[5,7],fan:1.75,shorter:.42,wide:.19,widest:.66,ribs:7,spread:.33},cM={rings:[[6,.1,.4,100,.2],[4,.04,.27,138,.9]]};function Yo(e,n,t,{count:r,len:o,wid:i,lobes:a=0,v0:s,v1:l,spread:c=.34}){let f=[];for(let u=0;u<r;u++){let d=t()*Math.PI*2,h=n*c*Math.sqrt(t()),g=o[0]+t()*(o[1]-o[0]);f.push([n/2+Math.cos(d)*h,n/2+Math.sin(d)*h,t()*Math.PI*2,g,g*i,a,s+t()*(l-s)])}f.sort((u,d)=>u[6]-d[6]);for(let u of f)qo(e,...u)}var rm=new Map;function om(e,n){return rm.set(e,n),e.onUpdate=()=>{e.image.data=null;for(let t of e.mipmaps)t.data=null},e}function j3(){for(let[e,n]of rm)e.image.data=n(),e.userData.cells&&(e.mipmaps=Jp(e.image.data,e.image.width,e.image.height,e.userData.cells)),e.needsUpdate=!0}var ea=null;function im(e){if(ea??={},ea[e])return ea[e];let n=om(jp(pc(e),ua(e)),()=>Ac(pc(e),ua(e)));return e==="willow"&&(n.wrapS=mn,n.wrapT=mn),ea[e]=n,n}var ua=e=>e==="pine"||wr[e]?.needles?[60,95,45]:e==="willow"?[110,130,60]:[80,115,50],Xe={cols:4,rows:4,kinds:["pine","leaf","birch","willowleaf","poplar","bush","oak","plane","chestnut","chestnutwhorl",...Object.keys(wr)]},ta=null;function Rc(){if(ta)return ta;let{data:e,w:n,h:t}=Dp();return ta=om(Qp(e,n,t,[Xe.cols,Xe.rows]),()=>Dp().data),ta}function Dp(){let e=256*Sn,n=e*Xe.cols,t=e*Xe.rows,r=new Uint8Array(n*t*4),[o,i,a]=ua("leaf");for(let s=0;s<n*t*4;s+=4)r[s]=o,r[s+1]=i,r[s+2]=a;return Xe.kinds.forEach((s,l)=>{let c=Ac(pc(s),ua(s)),f=l%Xe.cols*e,u=Math.floor(l/Xe.cols)*e;for(let d=0;d<e;d++)r.set(c.subarray(d*e*4,(d+1)*e*4),((u+d)*n+f)*4);am[s]=fM(c,e)}),{data:r,w:n,h:t}}var na=.025,am={};function fM(e,n){let t=Math.ceil(ya*255),[r,o,i,a]=[n,n,-1,-1];for(let s=0;s<n;s++)for(let l=0;l<n;l++)e[(s*n+l)*4+3]<t||(r=Math.min(r,l),i=Math.max(i,l),o=Math.min(o,s),a=Math.max(a,s));return i<0?null:[Math.max(0,r/n-na),Math.max(0,o/n-na),Math.min(1,(i+1)/n+na),Math.min(1,(a+1)/n+na)]}var sm=[[0,1],[1,1],[0,0],[1,0]];function uM(e,n,t=null){if(!e||!n)return e;Pc(e);let r=e.attributes.uv,o=Object.values(e.attributes),i=Math.min(n[0],n[1],1-n[2],1-n[3]);for(let a=0;a+3<r.count;a+=4){if(!sm.every(([c,f],u)=>r.getX(a+u)===c&&r.getY(a+u)===f))continue;let[s,l]=t?.get(a)??[0,0];dM(o,a,s>0?[i/s,i/l,1-i/s,1-i/l]:n)}for(let a of o)a.needsUpdate=!0;return e.boundingBox=null,e.boundingSphere=null,e}function dM(e,n,t){let[r,o,i,a]=t,s=[[r,a],[i,a],[r,o],[i,o]];for(let l of e)for(let c=0;c<l.itemSize;c++){let[f,u,d,h]=[0,1,2,3].map(g=>l.getComponent(n+g,c));s.forEach(([g,S],p)=>{let m=f+(u-f)*g,x=d+(h-d)*g;l.setComponent(n+p,c,x+(m-x)*S)})}}function hM(e,n){let t=e.attributes.uv,r=e.attributes.position,o=Zi(n),i=new Uint8Array(t.count*Er),a=new Map,s=(l,c)=>Math.hypot(r.getX(l)-r.getX(c),r.getY(l)-r.getY(c),r.getZ(l)-r.getZ(c));for(let l=0;l+3<t.count;l+=4){if(!sm.every(([h,g],S)=>t.getX(l+S)===h&&t.getY(l+S)===g))continue;let c=[0,1,2].map(h=>[0,1,2,3].reduce((g,S)=>g+r.getComponent(l+S,h),0)/4),[f,u]=op(s(l,l+1),s(l,l+2),o);a.set(l,[f,u]);let d=Jl(f,u,Ql(c[0],c[1],c[2]));for(let h=0;h<4;h++)i.set(d,(l+h)*Er)}return e.setAttribute("leafTile",new Ue(i,Er,!0)),a}function pM(e,n){let t=e.attributes.position,r=e.attributes.leafTile,o=Zi(n);for(let i=0;i+Gn<t.count;i+=Gn+1){let a=0;for(let c=1;c<=Gn;c++)a+=Math.hypot(t.getX(i+c)-t.getX(i),t.getY(i+c)-t.getY(i),t.getZ(i+c)-t.getZ(i))/Gn;let s=ip(a,o),l=Jl(s,s,Ql(t.getX(i),t.getY(i),t.getZ(i)),!0);for(let c=0;c<=Gn;c++)r.set(l,(i+c)*Er)}return r.needsUpdate=!0,e}var lo=null;function mM(){return lo||(lo=new Pi,lo.onBeforeCompile=e=>ec(e,Xe.cols,Xe.rows,!1),lo.customProgramCacheKey=()=>"leaf-depth-tiles2",lo)}function da(e){let n=e?.attributes?.position?.count??0;return e&&e.attributes.leafTile?.count!==n&&e.setAttribute("leafTile",new Ue(new Uint8Array(n*Er),Er,!0)),e}var Yt=(e,n)=>e==="leaf"&&gm.has(n)?"plane":Mn[e].texture,go=e=>Xe.kinds.includes(e)?"leaves":e,hc=e=>Xe.kinds.includes(e)?Rc():im(e);function Cr(e,n){if(!e)return e;let t=Math.max(0,Xe.kinds.indexOf(n)),r=e.attributes.position.count,o=new Float32Array(r*2);for(let i=0;i<r;i++)o[i*2]=t%Xe.cols/Xe.cols,o[i*2+1]=Math.floor(t/Xe.cols)/Xe.rows;return e.setAttribute("fCell",new Ue(o,2)),e}function jo(e,n,t=256*Sn){let r=Xe.kinds.indexOf(n);if(!e||r<0||e.userData.atlas)return e;Rc(),uM(e,am[n],hM(e,n));let o=e.attributes.uv,i=.5/t,a=r%Xe.cols,s=Math.floor(r/Xe.cols);for(let l=0;l<o.count;l++)o.setXY(l,(a+i+o.getX(l)*(1-2*i))/Xe.cols,(s+i+o.getY(l)*(1-2*i))/Xe.rows);return o.needsUpdate=!0,e.userData.atlas=n,e}function pc(e){let t=document.createElement("canvas");t.width=t.height=256*Sn;let r=t.getContext("2d",{willReadFrequently:!0});r.scale(Sn,Sn);let o=He(e==="pine"?5:e==="willow"?13:e==="oak"?9:e==="birch"?17:e==="poplar"?23:e==="bush"?29:e==="willowleaf"?31:e==="plane"?41:e==="chestnut"?43:e==="chestnutwhorl"?47:wr[e]?.seed??37);if(wr[e])wr[e].paint(r,256,o,{paintLeaf:qo,dilate:fn});else if(e==="willow"){for(let a=0;a<3;a++){let s=256*(.2+a*.3);for(let l=0;l<5;l++){let c=l/5*256,f=Math.PI/2+(o()-.5)*.15,u=256/5+20+o()*6,d=6.5,h=138+o()*55,g=s+(o()-.5)*12;qo(r,g,c,f,u,d,0,h),qo(r,g+(o()-.5)*16,c+u*.32,f+(o()-.5)*.2,u*.75,d*.8,0,h-15),c+u>254&&qo(r,g,c-256,f,u,d,0,h)}}fn(r,1)}else if(e==="pine"){for(let i=0;i<8;i++){let a=o()*Math.PI*2,s=256*(.3+o()*.4),l=256*(.3+o()*.4),c=256*(.22+o()*.1),f=s+Math.cos(a)*c,u=l+Math.sin(a)*c;r.strokeStyle="rgb(78,58,34)",r.lineWidth=2,r.beginPath(),r.moveTo(s,l),r.lineTo(f,u),r.stroke();for(let d=1;d<=18;d++){let h=d/18,g=s+(f-s)*h,S=l+(u-l)*h,p=14+o()*18,m=90+o()*60;for(let x of[-1,1]){let E=a+x*(.5+o()*.2);r.strokeStyle=`rgb(${m*.38|0},${m*.7|0},${m*.3|0})`,r.lineWidth=2.6,r.beginPath(),r.moveTo(g,S),r.lineTo(g+Math.cos(E)*p,S+Math.sin(E)*p),r.stroke()}}}fn(r,1)}else if(e==="oak"){let i=(a,s,l,c)=>{r.save(),r.translate(a,s),r.rotate(l);let f=3,u=c*.62;r.beginPath(),r.moveTo(0,0);for(let h=1;h<=28;h++){let g=h/28,S=Math.sin(g*Math.PI),p=.7+.3*Math.max(0,Math.sin(g*f*Math.PI));r.lineTo(g*c,u*S*p)}for(let h=28;h>=0;h--){let g=h/28,S=Math.sin(Math.max(g,.001)*Math.PI),p=.7+.3*Math.max(0,Math.sin(g*f*Math.PI));r.lineTo(g*c,-u*S*p)}r.closePath();let d=100+o()*70;r.fillStyle=`rgb(${d*.4|0},${d*.68|0},${d*.28|0})`,r.fill(),r.fillStyle=`rgb(${d*.58|0},${d*.94|0},${d*.4|0})`,r.save(),r.translate(c*.14,0),r.scale(.68,.52),r.fill(),r.restore(),r.strokeStyle=`rgba(${Math.min(255,d*.8)|0},${Math.min(255,d)|0},${d*.32|0},0.85)`,r.lineWidth=.9,r.beginPath(),r.moveTo(c*.08,0),r.lineTo(c*.88,0),r.stroke(),r.restore()};for(let a=0;a<22;a++){let s=o()*Math.PI*2,l=256*.34*Math.sqrt(o());i(256/2+Math.cos(s)*l,256/2+Math.sin(s)*l,o()*Math.PI*2,34+o()*28)}fn(r,2)}else if(e==="birch")Yo(r,256,o,{count:26,len:[18,32],wid:.52,v0:165,v1:225,spread:.4}),fn(r,1);else if(e==="plane"){let i=(a,s,l,c,f)=>{r.save(),r.translate(a,s),r.rotate(l),r.beginPath();let u=60;for(let d=0;d<=u;d++){let h=-Math.PI*.92+d/u*Math.PI*1.84,g=Math.pow(Math.abs(Math.cos(h*2.5)),.7),S=c*(.38+.62*g)*(.75+.25*Math.cos(h*.5)),p=Math.cos(h)*S,m=Math.sin(h)*S;d?r.lineTo(p,m):r.moveTo(p,m)}r.lineTo(-c*.12,0),r.closePath(),r.fillStyle=`rgb(${f*.42|0},${f*.7|0},${f*.3|0})`,r.fill(),r.save(),r.scale(.66,.66),r.fillStyle=`rgb(${f*.6|0},${f*.95|0},${f*.42|0})`,r.fill(),r.restore(),r.strokeStyle=`rgba(${Math.min(255,f*.75)|0},${Math.min(255,f)|0},${f*.35|0},0.8)`,r.lineWidth=.8;for(let d of[0,.4,-.4,.8,-.8])r.beginPath(),r.moveTo(-c*.1,0),r.lineTo(Math.cos(d*Math.PI)*c*.85,Math.sin(d*Math.PI)*c*.85),r.stroke();r.beginPath(),r.moveTo(-c*.1,0),r.lineTo(-c*.55,0),r.stroke(),r.restore()};for(let a=0;a<18;a++){let s=o()*Math.PI*2,l=256*.34*Math.sqrt(o());i(256/2+Math.cos(s)*l,256/2+Math.sin(s)*l,o()*Math.PI*2,17+o()*11,100+o()*70)}fn(r,2)}else if(e==="chestnut"){let i=nm,a=Lp(r,o),s=[];for(let l=0;l<i.hands;l++){let c=o()*Math.PI*2,f=256*i.spread*Math.sqrt(o());s.push([256/2+Math.cos(c)*f,256/2+Math.sin(c)*f,o()*Math.PI*2,i.reach[0]+o()*(i.reach[1]-i.reach[0]),96+o()*78])}s.sort((l,c)=>l[4]-c[4]);for(let l of s)a(...l);fn(r,2)}else if(e==="chestnutwhorl"){let i=cM,a=Lp(r,o),s=256/2;for(let[l,c,f,u,d]of i.rings)for(let h=0;h<l;h++){let g=d+h/l*Math.PI*2+(o()-.5)*.25;a(s+Math.cos(g)*256*c,s+Math.sin(g)*256*c,g,256*f*(.94+o()*.1),u+o()*30)}fn(r,2)}else e==="poplar"?(Yo(r,256,o,{count:48,len:[22,40],wid:.42,v0:90,v1:155,spread:.4}),fn(r,1)):e==="bush"?(Yo(r,256,o,{count:36,len:[18,34],wid:.7,v0:110,v1:175,spread:.4}),fn(r,1)):e==="willowleaf"?(Yo(r,256,o,{count:20,len:[36,64],wid:.2,v0:130,v1:190,spread:.32}),fn(r,1)):(Yo(r,256,o,{count:30,len:[28,50],wid:.46,v0:100,v1:170,spread:.38}),fn(r,2));return t}function fn(e,n){let{width:t,height:r}=e.canvas,o=e.getImageData(0,0,t,r);bp(o.data,o.data,t,r,n),e.save(),e.setTransform(1,0,0,1,0,0),e.putImageData(o,0,0),e.restore()}function gM(e,n,t,r){let o=n+t/2,i=t*.97,a=t*.04;e.strokeStyle="rgb(150,185,120)",e.lineWidth=2.2,e.beginPath(),e.moveTo(o,i),e.lineTo(o,a+6),e.stroke();let s=l=>t*.27*(l<.3?.4+.6*(l/.3):Math.pow((1-l)/.7,.75));for(let l=0;l<190;l++){let c=.05+.95*(l/190),f=s(c),u=o+(r()*2-1)*f,d=i+(a-i)*c+(r()-.5)*3,h=2.5+r()*1.6-c*.9,g=226+r()*29;e.fillStyle=`rgb(${g},${g},${g-6|0})`;for(let S=0;S<4;S++){let p=S/4*Math.PI*2+r()*1.5;e.beginPath(),e.arc(u+Math.cos(p)*h*.9,d+Math.sin(p)*h*.9,h,0,Math.PI*2),e.fill()}e.fillStyle=r()<.5?"rgb(235,200,90)":"rgb(225,120,135)",e.beginPath(),e.arc(u,d,h*.42,0,Math.PI*2),e.fill()}}var ra=null,yc=2;function lm(){if(ra)return ra;let e=128,n=document.createElement("canvas");n.width=e*Sn*yc,n.height=e*Sn;let t=n.getContext("2d",{willReadFrequently:!0});t.scale(Sn,Sn),gM(t,e,e,He(67));let r=He(61);for(let o=0;o<110;o++){let i=r()*Math.PI*2,a=e*.4*Math.sqrt(r()),s=e/2+Math.cos(i)*a,l=e/2+Math.sin(i)*a,c=220+r()*35,f=2.4+r()*1.4;t.fillStyle=`rgb(${c},${c},${c})`;for(let u=0;u<5;u++){let d=u/5*Math.PI*2+r();t.beginPath(),t.arc(s+Math.cos(d)*f,l+Math.sin(d)*f,f*.85,0,Math.PI*2),t.fill()}t.fillStyle="rgb(120,110,80)",t.beginPath(),t.arc(s,l,f*.45,0,Math.PI*2),t.fill()}return ra=jp(n,[200,200,200]),ra}function Pr(e,n,t,r,o=0,i=null){let a=[];for(let[s,[l,c,f,u]]of e.entries())for(let d=0;d<n;d++){let h=(d+.5)/n,g=Math.acos(1-2*h)+(r()-.5)*.3,S=d*2.39996+r()*.5,p=new J(Math.sin(g)*Math.cos(S),Math.cos(g),Math.sin(g)*Math.sin(S)),m=t*u*(.8+r()*.5),x=r()*Math.PI*2,E=.85+r()*.25;o&&(E-=o*r()),p.y<0&&(E/=Math.hypot(p.x,p.z,p.y/Zp));let _=p.clone().multiplyScalar(u*E).add(new J(l,c,f));if(i?.(s,_.x,_.y,_.z))continue;let M=new Lt(m,m),T=new Qt().setFromUnitVectors(new J(0,0,1),p);T.multiply(new Qt().setFromAxisAngle(new J(0,0,1),x)),M.applyQuaternion(T),M.translate(_.x,_.y,_.z);let A=M.attributes.position,v=M.attributes.normal;for(let w=0;w<A.count;w++){let y=new J(A.getX(w)-l,A.getY(w)-c,A.getZ(w)-f).normalize();v.setXYZ(w,y.x,y.y,y.z)}a.push(M)}return dn(We(a),a.length,r,{low:3,high:8.5})}var lc=new WeakMap;function cm(e,n){if(!e.shell)return{leafy:n,drop:null,heart:[]};if(!lc.has(e)){let{seen:t,heart:r}=Rp(n);lc.set(e,{leafy:t.map(o=>n[o]),drop:(o,i,a,s)=>yp(n,t[o],i,a,s),heart:r.map(o=>n[o])})}return lc.get(e)}function fm(e,n,t=$o){if(!e.length)return null;let r=[];for(let[a,s,l,c]of e){let f=n()*Math.PI;for(let u=0;u<t.planes;u++){let d=t.size*c*(.9+n()*.2),h=n()*Math.PI*2,g=u===0?-Math.PI/2+(n()-.5)*.5:(n()-.5)*.5,S=Math.max(t.tiles,Math.ceil(d/t.tile)),p=d/S;for(let m=0;m<S;m++)for(let x=0;x<S;x++){let E=new Lt(p,p);E.translate((m+.5)*p-d/2,(x+.5)*p-d/2,0),E.rotateZ(h),E.rotateX(g),E.rotateY(f+u/t.planes*Math.PI),E.translate(a,s,l);let _=E.attributes.position,M=E.attributes.normal;for(let T=0;T<_.count;T++){let A=new J(_.getX(T)-a,_.getY(T)-s,_.getZ(T)-l).normalize();M.setXYZ(T,A.x,A.y,A.z)}r.push(E)}}}let o=We(r),i=new Float32Array(o.attributes.position.count*3).fill(t.shade);return o.setAttribute("color",new Ue(i,3)),o}var um=(e,n)=>e&&n?We([e,n.clone()]):e;function mc(e,n,t,r){let o=[];for(let[i,a,s,l]of e)for(let c=0;c<n;c++){let f=r()*Math.PI*2,u=l*(.15+.9*Math.pow(r(),.5)),d=(r()-.28)*l,h=t*l*(.7+r()*.5),g=new Lt(h,h*(.8+r()*.3)),S=new J(Math.cos(f),.25+r()*.55,Math.sin(f)).normalize(),p=new Qt().setFromUnitVectors(new J(0,0,1),S);p.multiply(new Qt().setFromAxisAngle(new J(0,0,1),r()*Math.PI)),g.applyQuaternion(p),g.translate(i+Math.cos(f)*u,a+d,s+Math.sin(f)*u);let m=g.attributes.position,x=g.attributes.normal;for(let E=0;E<m.count;E++){let _=new J(m.getX(E)-i,(m.getY(E)-a)*.5+.45,m.getZ(E)-s).normalize();x.setXYZ(E,_.x,_.y,_.z)}o.push(g)}return dn(We(o),o.length,r,{low:3,high:8.5})}var _M={out:[.8,.62],size:[.62,.45],drop:[.55,-.35]};function vM(e,n,t=_M){let[r,o,i,a,s]=e[0],l=e.at(-1);return[[r*t.size[0],o*.8,i-t.drop[0],a+Math.cos(n)*r*t.out[0],s+Math.sin(n)*r*t.out[0]],[r*t.size[1],o*.7,(i+l[2])/2-t.drop[1],a-Math.cos(n+.5)*r*t.out[1],s-Math.sin(n+.5)*r*t.out[1]]]}function cc(e,n,t,r,o,i,a){if(e!=="scots"||!r)return r;let s=vM(o,(n*7+t*13)%20*.314),l=s.map(([c,,f,u,d])=>[u,f,d,c]);return We([r,Kt(uo(s,He(23559+a*101+t*31),i),l)])}function uo(e,n,{every:t=1,grow:r=1,deep:o=null,under:i=0}={}){let a=Ia(e),s=[];for(let[f,u,d,h,g]of a){let S=Math.max(3,Math.round(d/t));for(let p=0;p<S;p++){if(n()<.12)continue;let m=p/S*Math.PI*2+n()*.4,x=(1.5+f*.45)*(.8+n()*.4)*1.28*r,E=new Lt(x,x*.8);E.rotateX(-Math.PI/2+.55+n()*.2),E.translate(0,0,f*(o?o[0]+n()*(o[1]-o[0]):.55+n()*.15)),E.rotateY(-m),E.translate(h,u-.6+n()*.4,g);let _=E.attributes.position,M=E.attributes.normal;for(let T=0;T<_.count;T++){let A=new J(_.getX(T)-h,.6,_.getZ(T)-g).normalize();M.setXYZ(T,A.x,A.y,A.z)}s.push(E)}}let l=dn(We(s),s.length,n,{low:1,high:10});if(!i)return l;let c=SM(e,{count:i/t,grow:r});return We([l,EM(e,{count:i/t,grow:r}),...c?[c]:[]])}var Ar={gap:.45,from:.3,to:.65,perMetre:2.5,least:4},xM=e=>(1.5+e*.45)*1.28*.8;function SM(e,{count:n=1,grow:t=1}={}){if(e.some(a=>a[5]!=null))return null;let r=He(Math.round(e.reduce((a,[s,l,c])=>a+s*131+l*17+c*7,0)*1e3)^28702),o=Ia(e).sort((a,s)=>a[1]-s[1]),i=[];for(let a=1;a<o.length;a++){let[s,l,,c,f]=o[a-1],[u,d,,h,g]=o[a],S=(s+u)/2;if(d-l<=Ar.gap*xM(S))continue;let[p,m,x]=[(l+d)/2,(c+h)/2,(f+g)/2],E=Math.max(Ar.least,Math.round((Ar.least+S*Ar.perMetre)*n));for(let _=0;_<E;_++){let M=_/E*Math.PI*2+r()*.5,T=(1.5+S*.45)*(.8+r()*.4)*1.28*t,A=new Lt(T,T*.8);A.rotateX(-Math.PI/2+.55+r()*.2),A.translate(0,0,S*(Ar.from+r()*(Ar.to-Ar.from))),A.rotateY(-M),A.translate(m,p-.6+r()*.4,x);let v=A.attributes.position,w=A.attributes.normal;for(let y=0;y<v.count;y++){let P=new J(v.getX(y)-m,.6,v.getZ(y)-x).normalize();w.setXYZ(y,P.x,P.y,P.z)}i.push(A)}}return i.length?dn(We(i),i.length,r,{low:1,high:10}):null}var tr={perMetre:2.6,from:.3,to:.75,size:.8,shade:.72};function EM(e,{count:n=1,grow:t=1}={}){let r=He(Math.round(e.reduce((s,[l,c,f])=>s+l*131+c*17+f*7,0)*1e3)^3342),o=[];for(let[s,l,c,f,u]of e){let d=Math.max(3,Math.round(s*tr.perMetre*n));for(let h=0;h<d;h++){if(r()<.1)continue;let g=h/d*Math.PI*2+r()*.5,S=tr.from+r()*(tr.to-tr.from),p=(1.5+s*.45)*(.8+r()*.4)*1.28*tr.size*t,m=new Lt(p,p*.8);m.rotateX(-Math.PI/2+.15+r()*.2),m.translate(0,0,s*S),m.rotateY(-g),m.translate(f,c-l*(.3+.22*S)-.1,u);let x=m.attributes.position,E=m.attributes.normal;for(let _=0;_<x.count;_++){let M=new J(x.getX(_)-f,-.5,x.getZ(_)-u).normalize();E.setXYZ(_,M.x,M.y,M.z)}o.push(m)}}let i=dn(We(o),o.length,r,{low:1,high:10}),a=i.attributes.color;for(let s=0;s<a.count;s++)a.setXYZ(s,a.getX(s)*tr.shade,a.getY(s)*tr.shade,a.getZ(s)*tr.shade);return i}var ir={pine:[{name:"dark green",hue:[.292,.347],sat:[.35,.45],light:[.24,.32],weight:4},{name:"blue-grey",hue:[.4,.46],sat:[.18,.3],light:[.3,.38],weight:1.5},{name:"deep",hue:[.31,.36],sat:[.3,.4],light:[.18,.24],weight:1},{name:"yellow-green",hue:[.25,.29],sat:[.3,.4],light:[.27,.33],weight:.9}],leaf:[{name:"mid green",hue:[.236,.292],sat:[.38,.5],light:[.3,.4],weight:4},{name:"fresh",hue:[.2,.25],sat:[.48,.6],light:[.36,.44],weight:2},{name:"deep",hue:[.27,.33],sat:[.35,.45],light:[.22,.29],weight:2},{name:"olive",hue:[.15,.2],sat:[.35,.45],light:[.3,.37],weight:1.2},{name:"silvery",hue:[.24,.3],sat:[.12,.22],light:[.38,.46],weight:.8},{name:"copper beech",hue:[.96,1],sat:[.25,.38],light:[.2,.27],weight:.25},{name:"lime",hue:[.19,.23],sat:[.5,.6],light:[.38,.45],weight:.7},{name:"blue-green",hue:[.3,.36],sat:[.26,.36],light:[.26,.33],weight:.9},{name:"turning",hue:[.09,.13],sat:[.5,.62],light:[.34,.42],weight:.12}],birch:[{name:"fresh",hue:[.19,.24],sat:[.45,.58],light:[.38,.46],weight:3},{name:"mid",hue:[.23,.27],sat:[.38,.5],light:[.33,.4],weight:2},{name:"turning",hue:[.12,.16],sat:[.5,.6],light:[.38,.45],weight:.3},{name:"deep",hue:[.24,.29],sat:[.35,.45],light:[.28,.34],weight:1}],willow:[{name:"yellow-green",hue:[.17,.22],sat:[.4,.55],light:[.38,.46],weight:3},{name:"silvery",hue:[.2,.26],sat:[.18,.3],light:[.4,.47],weight:1.5}],poplar:[{name:"deep",hue:[.26,.31],sat:[.35,.45],light:[.24,.3],weight:2},{name:"fresh",hue:[.22,.26],sat:[.42,.54],light:[.32,.4],weight:1.5},{name:"silvery",hue:[.22,.28],sat:[.14,.24],light:[.36,.43],weight:.6}],bush:[{name:"dark",hue:[.28,.34],sat:[.3,.42],light:[.2,.27],weight:3},{name:"glossy",hue:[.3,.36],sat:[.35,.48],light:[.24,.3],weight:2},{name:"yellow-green",hue:[.2,.24],sat:[.35,.48],light:[.28,.35],weight:1.5},{name:"golden",hue:[.14,.18],sat:[.5,.62],light:[.36,.44],weight:.6},{name:"blue-grey",hue:[.42,.48],sat:[.14,.24],light:[.3,.37],weight:.8},{name:"purple-leaved",hue:[.93,.99],sat:[.25,.38],light:[.2,.27],weight:.4},{name:"silvery",hue:[.24,.3],sat:[.1,.18],light:[.4,.47],weight:.4}],scots:[{name:"yellow-green",hue:[.22,.27],sat:[.28,.38],light:[.27,.34],weight:3},{name:"grey-green",hue:[.27,.32],sat:[.18,.28],light:[.28,.34],weight:1.5}],oak:[{name:"mid green",hue:[.22,.28],sat:[.35,.47],light:[.27,.36],weight:3},{name:"deep",hue:[.26,.31],sat:[.32,.42],light:[.22,.28],weight:2},{name:"olive",hue:[.16,.21],sat:[.32,.42],light:[.28,.34],weight:1},{name:"fresh",hue:[.2,.24],sat:[.42,.52],light:[.32,.4],weight:1}],column:[{name:"yew",hue:[.36,.42],sat:[.25,.36],light:[.15,.19],weight:3},{name:"cypress",hue:[.3,.36],sat:[.28,.38],light:[.16,.2],weight:1.5}],spruce:[{name:"blue-green",hue:[.38,.45],sat:[.2,.32],light:[.23,.3],weight:3},{name:"dark",hue:[.33,.39],sat:[.25,.35],light:[.2,.26],weight:1.5},{name:"silver-blue",hue:[.45,.5],sat:[.15,.25],light:[.32,.38],weight:.6}],snag:[{name:"bare twigs",hue:[.07,.12],sat:[.1,.18],light:[.3,.38],weight:1}],beech:[{name:"bright",hue:[.21,.26],sat:[.45,.56],light:[.3,.38],weight:3},{name:"deep",hue:[.24,.29],sat:[.36,.46],light:[.25,.31],weight:1.5},{name:"copper",hue:[.93,.98],sat:[.24,.34],light:[.16,.21],weight:.65}],chestnut:[{name:"dark",hue:[.27,.32],sat:[.38,.48],light:[.25,.31],weight:3},{name:"mid",hue:[.25,.29],sat:[.42,.52],light:[.3,.36],weight:1.5}],cedar:[{name:"blue-green",hue:[.36,.43],sat:[.18,.28],light:[.21,.27],weight:3},{name:"silvery",hue:[.4,.47],sat:[.12,.2],light:[.3,.36],weight:1}],holly:[{name:"dark glossy",hue:[.29,.35],sat:[.32,.44],light:[.16,.21],weight:3},{name:"variegated",hue:[.17,.22],sat:[.3,.42],light:[.3,.36],weight:.4}],hawthorn:[{name:"fresh",hue:[.21,.26],sat:[.4,.5],light:[.28,.35],weight:3},{name:"grey-green",hue:[.24,.29],sat:[.24,.34],light:[.27,.33],weight:1.2}]},co=Object.freeze({hue:-.045,sat:.9,light:.74,from:.14,to:.5,yellowest:.15});for(let e of Object.values(ir))for(let n of e){let t=(n.hue[0]+n.hue[1])/2;t<co.from||t>co.to||(n.hue=n.hue.map(r=>Math.max(Math.min(r,co.yellowest),r+co.hue)),n.sat=n.sat.map(r=>r*co.sat),n.light=n.light.map(r=>Math.max(.15,r*co.light)))}var MM={share:.0125};ir.accent=[{name:"gold",hue:[.11,.14],sat:[.5,.62],light:[.36,.43],weight:1.2},{name:"copper",hue:[.03,.065],sat:[.42,.55],light:[.27,.33],weight:1}];var bM=new Set([dt.leaf,dt.birch,dt.willow,dt.poplar,dt.oak,dt.beech,dt.chestnut,dt.hawthorn]);ir.autumn=[...ir.accent,{name:"rust",hue:[.07,.095],sat:[.5,.62],light:[.3,.36],weight:1},{name:"red",hue:[0,.025],sat:[.45,.6],light:[.28,.34],weight:.5},{name:"turning",hue:[.15,.19],sat:[.45,.55],light:[.32,.38],weight:1.1}];ir.scrub=[{name:"thorn",hue:[.27,.32],sat:[.3,.42],light:[.2,.26],weight:3},{name:"bramble",hue:[.3,.35],sat:[.32,.44],light:[.23,.29],weight:2},{name:"sallow",hue:[.22,.26],sat:[.28,.4],light:[.28,.34],weight:1.5},{name:"olive",hue:[.18,.22],sat:[.25,.36],light:[.25,.31],weight:.8}];ir.dead=[{name:"dead leaves",hue:[.05,.1],sat:[.3,.42],light:[.24,.3],weight:1}];var dm=[{name:"pink",hue:[.93,.97],sat:[.55,.75],light:[.72,.8],weight:3},{name:"magenta",hue:[.87,.92],sat:[.55,.7],light:[.55,.65],weight:1.5},{name:"white",hue:[.1,.16],sat:[.1,.3],light:[.9,.95],weight:2},{name:"lilac",hue:[.74,.8],sat:[.35,.55],light:[.7,.78],weight:1.5},{name:"red",hue:[.98,1],sat:[.6,.75],light:[.45,.52],weight:1},{name:"yellow",hue:[.13,.16],sat:[.75,.9],light:[.55,.62],weight:1.2},{name:"orange",hue:[.06,.09],sat:[.7,.85],light:[.55,.62],weight:.4}];ir.gorse=[{name:"gorse",hue:[.3,.37],sat:[.28,.4],light:[.15,.2],weight:3},{name:"young gorse",hue:[.26,.3],sat:[.3,.4],light:[.18,.22],weight:1}];var TM=[{name:"gorse yellow",hue:[.115,.135],sat:[.88,.98],light:[.42,.5],weight:3},{name:"pale gorse",hue:[.13,.15],sat:[.75,.88],light:[.52,.58],weight:1}],wM=[{name:"white",hue:[.1,.16],sat:[.08,.22],light:[.9,.95],weight:4},{name:"cream",hue:[.13,.16],sat:[.3,.45],light:[.84,.9],weight:1}];function yr(e,n,t=new ye,r=ir[e]){let o=n()*r.reduce((s,l)=>s+l.weight,0),i=r.find(s=>(o-=s.weight)<0)??r[0],a=([s,l])=>s+n()*(l-s);return t.setHSL(a(i.hue)%1,a(i.sat),a(i.light))}function dn(e,n,t,{low:r=0,high:o=10}={}){let i=e.attributes.position,a=new Float32Array(i.count*3),s=i.count/n;for(let l=0;l<n;l++){let c=.84+t()*.28,f=(t()-.5)*.08;for(let u=Math.floor(l*s);u<Math.floor((l+1)*s);u++){let d=Math.min(1,Math.max(0,(i.getY(u)-r)/(o-r))),h=c*(.82+.22*d);a[u*3]=Math.min(1,h*(1+f)),a[u*3+1]=Math.min(1,h),a[u*3+2]=Math.min(1,h*(1-f))}}return e.setAttribute("color",new Ue(a,3)),e}var AM={foot:.82,crown:.5,from:0,to:.5,cool:[.02,.05]},RM={foot:.98,crown:.8,from:0,to:.5,cool:[.01,.05]},hm=e=>Ma(e,RM);function Ma(e,n=AM){let t=xo(n.from,n.to,e),r=n.foot+(n.crown-n.foot)*t,o=n.cool[0]+(n.cool[1]-n.cool[0])*t;return[r*(1-o),r,r*(1+o)]}var yM={high:1.5,arc:.42,tint:[.72,1.12,.6]};function CM(e,n,t=yM){let r=1-xo(t.high*.25,t.high,e),o=1-xo(t.arc*.4,t.arc,Math.abs(n-.5)),i=r*o;return i<=0?null:t.tint.map(a=>1+(a-1)*i)}var Rr={rings:4,fine:8,sides:6,fineSides:7,flare:[0,.2,.56,1],branch:[3,4]};function fo(e,n=null,t="furrowed",r=!1,o=!1){let i=n===!0||n==="birch"||n==="smooth"?hm:Ma,a=o?null:i,s=o?null:()=>i(1);n===!0&&(n="birch");let l=Bn[t]??0,c=He(Math.round(e.height*1e3+e.a*100)),f=n==="birch"||n==="scots"||n==="plane",u=null,d=null;if(n==="birch"){let A=Array.from({length:84},()=>c()<.2?.28+c()*.2:1);u=(v,w,y)=>v<.12?.45+v*3:A[y%12*7+w%7],d=()=>.85}else if(n==="plane"){let A=Array.from({length:84},()=>{let v=c();return v<.25?[1.45,1.42,1.2]:v<.45?[1.1,1.15,.9]:v<.6?[1.15,1.15,1.15]:[1,1,1]});u=(v,w,y)=>A[y%12*7+w%7]}else if(n==="scots"){let A=[.62,.66,.78],v=Array.from({length:84},()=>.9+c()*.18);u=(w,y,P)=>{let D=Math.min(1,Math.max(0,(w-.3)/.35)),N=v[P%12*7+y%7];return A.map(L=>(L+(1-L)*D)*N)},d=()=>[1,.97,.95]}let h=u,g=(A,v,w,y)=>{let P=h?h(A,v,w):1,D=CM(A*e.height,(v+.5)/y);if(!D)return P;let[N,L,H]=Array.isArray(P)?P:[P,P,P];return[N*D[0],L*D[1],H*D[2]]},S=r?f?Rr.fine:Rr.rings:f?yt?18:12:yt?7:6,p=Math.min(.5,of(e)/e.height),m=(r?Rr.flare:[0,.08,.2,.36,.56,.78,1]).map(A=>A*p);for(let A=1;A<=S;A++)m.push(p+(1-p)*(A/S));let x=r?f?Rr.fineSides:Rr.sides:yt?12:10,[E,_]=r?Rr.branch:yt?[6,6]:[4,5],M=[bt(A=>Un(e,A),A=>Fr(e,A),m.length-1,x,(A,v,w)=>g(A,v,w,x),l,{ts:m,flare:(A,v)=>af(e,A,v),under:a})],T=0;for(let A of e.branches)if(A.stem){let v=++T*5;M.push(bt(w=>Or(e,A,w),w=>Hr(A,w),S,x,u?(w,y,P)=>u(w,y,P+v):null,l,{under:a}))}else M.push(bt(v=>Or(e,A,v),v=>Hr(A,v),E,_,d,l,{under:s}));return We(M)}var PM=1.2;function bt(e,n,t,r,o=null,i=0,{ts:a=null,flare:s=null,under:l=null}={}){let c=M=>a?a[M]:M/t,f=[],u=[],d=[],h=[],g=[],S=M=>{let T=e(M),A=e(Math.min(1,M+.02)),v=e(Math.max(0,M-.02)),w=new J(A[0]-v[0],A[1]-v[1],A[2]-v[2]).normalize(),y=Math.abs(w.y)<.9?new J(0,1,0):new J(1,0,0),P=new J().crossVectors(w,y).normalize(),D=new J().crossVectors(w,P).normalize(),N=n(M),L=Math.hypot(A[0]-v[0],A[1]-v[1],A[2]-v[2])||1;return Array.from({length:r},(H,B)=>{let I=B/r*Math.PI*2,V=P.clone().multiplyScalar(Math.cos(I)).addScaledVector(D,Math.sin(I)),X=s?N*s(M,I):N,K=V;if(s){let Q=n(Math.min(1,M+.02))*s(Math.min(1,M+.02),I),ge=n(Math.max(0,M-.02))*s(Math.max(0,M-.02),I);K=V.clone().addScaledVector(w,(ge-Q)/L).normalize()}return{p:[T[0]+V.x*X,T[1]+V.y*X,T[2]+V.z*X],n:[K.x,K.y,K.z]}})},p=Array.from({length:t+1},(M,T)=>S(c(T))),m=yt?.68:PM,x=Math.max(1,Math.round(2*Math.PI*n(0)/m)),E=[0];for(let M=1;M<=t;M++){let[T,A,v]=e(c(M-1)),[w,y,P]=e(c(M));E.push(E[M-1]+Math.hypot(w-T,y-A,P-v))}for(let M=0;M<t;M++)for(let T=0;T<r;T++){let A=p[M][T],v=p[M][(T+1)%r],w=p[M+1][T],y=p[M+1][(T+1)%r],P=o?o((c(M)+c(M+1))/2,T,M):1,[D,N,L]=Array.isArray(P)?P:[P,P,P],[H,B]=l?[l(c(M)),l(c(M+1))]:[null,null],I=T/r*x,V=(T+1)/r*x,X=E[M]/m,K=E[M+1]/m;for(let[Q,ge,xe,De]of[[A,I,X,H],[v,V,X,H],[w,I,K,B],[v,V,X,H],[y,V,K,B],[w,I,K,B]])f.push(...Q.p),u.push(...Q.n),De?d.push(D*De[0],N*De[1],L*De[2]):d.push(D,N,L),h.push(ge,xe),g.push(i)}let _=new Mt;return _.setAttribute("position",new en(f,3)),_.setAttribute("normal",new en(u,3)),_.setAttribute("color",new en(d,3)),_.setAttribute("fBarkUv",new en(h,2)),_.setAttribute("fBarkKind",new en(g,1)),_}var LM=`
          float bNear = 1.0 - smoothstep(${nt(Zo.full)}, ${nt(Zo.fade)}, length(vViewPosition));
          if (bNear > 0.0) {
            vec3 n0 = normalize(vNormal);
            vec3 p0 = dFdx(-vViewPosition);
            vec3 p1 = dFdy(-vViewPosition);
            vec2 u0 = dFdx(vBark.xy);
            vec2 u1 = dFdy(vBark.xy);
            vec3 p1n = cross(p1, n0);
            vec3 p0n = cross(n0, p0);
            vec3 bT = p1n * u0.x + p0n * u1.x;
            vec3 bB = p1n * u0.y + p0n * u1.y;
            float bDet = max(dot(bT, bT), dot(bB, bB));
            float bS = bDet == 0.0 ? 0.0 : inversesqrt(bDet);
            vec3 bV = normalize(vViewPosition);
            vec2 bView = vec2(dot(bV, bT * bS), dot(bV, bB * bS)) / max(dot(bV, n0), 0.25);
            for (int j = 0; j < 2; j++) {
              float h = texture(tBark, vec3(bUv, layer)).r;
              bUv += bView * (h - 0.55) * ${nt(Zo.depth)} * bNear * 0.5;
            }
          }`;function DM(e){if(!Pe)return e;let n={tBark:ko().tBark};return e.onBeforeCompile=t=>{Object.assign(t.uniforms,n),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 fBarkUv;
attribute float fBarkKind;
varying vec3 vBark;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vBark = vec3(fBarkUv, fBarkKind);`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2DArray tBark;
varying vec3 vBark;
vec2 bLean = vec2(0.0);`).replace("#include <map_fragment>",`#include <map_fragment>
        {
          float px = max(fwidth(vBark.x), fwidth(vBark.y));
          float k = 1.0 - smoothstep(0.03, 0.2, px);
          float layer = floor(vBark.z + 0.5);
          vec2 bUv = vBark.xy;
          ${LM}
          vec3 t = texture(tBark, vec3(bUv, layer)).rgb;
          vec3 tHi = texture(tBark, vec3(fract(bUv * 2.15), layer)).rgb;
          t = mix(t, min(t, tHi), bNear * 0.65);
          diffuseColor.rgb *= mix(1.0, 0.42 + 0.78 * t.r, k * 0.9);
          // (Close up, darker down in the cracks.)
          diffuseColor.rgb *= 1.0 - ${nt(Zo.cracks)} * bNear * (1.0 - smoothstep(0.15, 0.6, t.r));
          bLean = vec2(t.g * 2.0 - 1.0, 1.0 - t.b * 2.0) * k * (1.0 + ${nt(Zo.lean)} * bNear);
        }`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        {
          // Round the trunk and up it, in view terms, from how the bark's
          // co-ordinates change across the screen.
          vec3 q0 = dFdx(-vViewPosition);
          vec3 q1 = dFdy(-vViewPosition);
          vec2 s0 = dFdx(vBark.xy);
          vec2 s1 = dFdy(vBark.xy);
          vec3 q1p = cross(q1, normal);
          vec3 q0p = cross(normal, q0);
          vec3 T = q1p * s0.x + q0p * s1.x;
          vec3 B = q1p * s0.y + q0p * s1.y;
          float det = max(dot(T, T), dot(B, B));
          float sc = det == 0.0 ? 0.0 : inversesqrt(det);
          normal = normalize(normal + (T * bLean.x + B * bLean.y) * sc * 0.8);
        }`)},e.customProgramCacheKey=()=>"bark-v4-ultra",e}var Ip=.12,oa={top:.2,under:.32},nr={span:2.6,between:.6,bright:1.1,fade:[70,130],average:[.243,.445,.119]},Up=()=>Array.from({length:Xe.cols*Xe.rows},(e,n)=>Zi(Xe.kinds[n]??"leaf"));function IM(e,n,t=!1){n&&(e.alphaToCoverage=!0);let r=n?Rc():null;return e.onBeforeCompile=o=>{r&&(o.uniforms.tLeaves={value:r}),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 tLocal;
varying float tUnder;${r?`
attribute vec2 fCell;
varying vec2 vCell;
varying vec3 tAt;
varying vec3 tFace;`:""}${t?`
attribute vec4 fBark;
varying vec4 vBark;`:""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
        tLocal = position;
        #ifdef USE_INSTANCING
          tLocal += instanceMatrix[3].xyz * 0.37;
        #endif
        #ifdef USE_BATCHING
          tLocal += batchingMatrix[3].xyz * 0.37;
        #endif
        ${t?"vBark = fBark;":""}
        ${r?"vCell = fCell; tAt = position; tFace = normal;":""}
        tUnder = clamp(-normal.y, 0.0, 1.0);`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 tLocal;
        varying float tUnder;
        ${r?`uniform sampler2D tLeaves;
varying vec2 vCell;
varying vec3 tAt;
varying vec3 tFace;`:""}
        ${t?"varying vec4 vBark;":""}
        float tHash(vec3 p) {
          p = fract(p * 0.3183099 + 0.1);
          p *= 17.0;
          return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
        }
        float tNoise(vec3 x) {
          vec3 i = floor(x);
          vec3 f = fract(x);
          f = f * f * (3.0 - 2.0 * f);
          return mix(mix(mix(tHash(i), tHash(i + vec3(1, 0, 0)), f.x), mix(tHash(i + vec3(0, 1, 0)), tHash(i + vec3(1, 1, 0)), f.x), f.y),
                     mix(mix(tHash(i + vec3(0, 0, 1)), tHash(i + vec3(1, 0, 1)), f.x), mix(tHash(i + vec3(0, 1, 1)), tHash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
        }`).replace("#include <map_fragment>",`#include <map_fragment>
        float clumps = tNoise(tLocal * 1.6) * 0.6 + tNoise(tLocal * 4.3) * 0.4;
        ${n?`// The gaps' edges eased over a pixel (alpha to coverage), not cut
        // hard - a hard edge crawled as the crown swayed.
        float tCut = ${nt(oa.top)} + ${nt(oa.under-oa.top)} * tUnder;
        float tEdge = fwidth(clumps) + 1e-4;
        float tCover = smoothstep(tCut - tEdge, tCut + tEdge, clumps);
        if (tCover <= 0.0) discard;
        diffuseColor.a *= tCover;`:""}
        // (Toned down beyond about 60 m, where it read as noise.)
        diffuseColor.rgb *= mix(0.78 + 0.4 * clumps, 0.97, smoothstep(45.0, 90.0, length(vViewPosition)));
        ${r?`// Its kind's leaves over it (CROWN_LEAVES), from the side it faces most.
        vec3 tAbs = abs(tFace);
        vec2 tQ = (tAbs.y >= tAbs.x && tAbs.y >= tAbs.z ? tAt.xz : tAbs.x >= tAbs.z ? tAt.zy : tAt.xy) / ${nt(nr.span)};
        vec2 tCellSize = vec2(${nt(1/Xe.cols)}, ${nt(1/Xe.rows)});
        ${lp(Xe.cols,Xe.rows,Up(),nr.span)}
        vec3 tWorn = mix(vec3(${nt(nr.between)}), tLeaf.rgb / vec3(${nr.average.map(nt).join(", ")}) * ${nt(nr.bright)}, smoothstep(0.2, 0.6, tLeaf.a));
        diffuseColor.rgb *= mix(tWorn, vec3(1.0), smoothstep(${nt(nr.fade[0])}, ${nt(nr.fade[1])}, length(vViewPosition)));`:""}`).replace("#include <alphamap_fragment>",`#include <alphamap_fragment>
        ${t?"diffuseColor.rgb = mix(diffuseColor.rgb, vBark.rgb, vBark.a);":""}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        totalEmissiveRadiance += diffuseColor.rgb * ${nt(Ip)} * tUnder${t?" * (1.0 - vBark.a)":""};`)},e.customProgramCacheKey=()=>`leafy-crown-v6-${n?"g":"s"}${t?"b":""}${n?"-tiles2":""}`,Qn(e,"crown"),cn(e,"crown",{gaps:n?oa:null,bark:t,glow:Ip,leaves:r?{map:r,cols:Xe.cols,rows:Xe.rows,...nr,spans:Up()}:null})}var pm=e=>Math.min(1,Math.max(0,(e-ui[0])/(ui[1]-ui[0]))),Np=pm(1),ha={across:.82,up:.92},UM=.68,Cc=e=>Mn[e]?.under??UM;function Pc(e,n=1,t=1){if(!e)return{r:0,y:0};if(!e.userData.reach){let i=e.attributes.position,a=0,s=0;for(let l=0;l<i.count;l++)a=Math.max(a,Math.hypot(i.getX(l),i.getZ(l))),s=Math.max(s,Math.abs(i.getY(l)));e.userData.reach={r:a,y:s}}let{r,y:o}=e.userData.reach;return{r:r*n,y:o*t}}function mm(e){if(!e)return null;if(!e.userData.hull){let n=e.attributes.position,t=[];for(let r=0;r<n.count;r++)t.push([n.getX(r),n.getZ(r)]);e.userData.hull=Float32Array.from(vf(t).flat())}return e.userData.hull}var NM=.14,FM=.035,Mn={pine:{bark:"bark",texture:"pine",tex:"plates"},leaf:{bark:"bark",texture:"leaf",cards:24,size:1.22,boughs:!0,ends:{near:5,close:8,droop:.4,under:-.7,radius:[.5,.7]}},birch:{bark:"barkBirch",texture:"birch",cards:46,closeCards:30,size:1.18,drawn:{cards:30,size:1.18},trunk:"birch",tex:"birch"},willow:{bark:"barkWillow",texture:"willowleaf",cards:24,size:1.13,under:.85,ends:{near:3,close:5,droop:.5,up:.1}},poplar:{bark:"barkPoplar",texture:"poplar",cards:36,closeCards:27,size:1.3,drawn:{cards:27,size:1.22},ends:{near:3,close:5,droop:-.3,up:1.6,radius:[.36,.48]}},bush:{bark:"bark",texture:"bush",cards:21,size:1.22,crownDetail:1},scots:{bark:"barkScots",texture:"scots",trunk:"scots",tex:"plates"},oak:{bark:"barkOak",texture:"oak",cards:21,size:1.35,ends:{near:3.5,close:6,droop:.22,up:.55}},column:{bark:"bark",texture:"pine",tex:"plates"},spruce:{bark:"bark",texture:"spruce",tex:"plates"},snag:{bark:"barkSnag",texture:null},beech:{bark:"barkBeech",texture:"beech",trunk:"smooth",cards:44,closeCards:26,size:1.36,drawn:{cards:26,size:1.2},under:.82,tex:"plane",ends:{near:4.5,close:7,droop:.12,up:1.3,radius:[.46,.62]}},chestnut:{bark:"barkChestnut",texture:"chestnut",cards:22,size:1.42,under:.58,ends:{near:6,close:8,droop:.34,picture:"chestnutwhorl"}},cedar:{bark:"barkCedar",texture:"cedar",tex:"plates"},holly:{bark:"barkHolly",texture:"holly",cards:24,size:1,under:.85,tex:"plane",ends:{near:3.5,close:6,droop:.2,up:.3}},hawthorn:{bark:"barkHawthorn",texture:"hawthorn",cards:34,closeCards:20,size:1.15,drawn:{cards:20,size:1},under:.8,ends:{near:6,close:9,droop:.4,up:.3,under:-.9}}},Lc=e=>sf.has(dt[e]),Dc=e=>!!(e?.plates||e?.tall),Fp=0,Op=1,gm=new Set([3,5,7]),En=null,zn=null,Hp=null,mo=()=>({kinds:ot,shapes:ot.map((e,n)=>Ua(n)),high:Pe,extra:Rt,ultra:yt,phone:It,leafScale:Sn,atlas:[Xe.cols,Xe.rows,Xe.kinds.length],blossomCells:yc,candles:Aa,haws:or,pictures:Object.keys(wr),ends:[Wo,ot.map(e=>Mn[e].ends??null)],crowns:ot.map(e=>Mn[e].crownDetail??null),crownLeaves:1,leafTiles:1,...ni?{fine:Ta.more}:{}});function Q3(){return Hp??=ic(ft,Gr(["tree shapes",mo()]),"shapes").then(e=>zn=e).catch(()=>null),Hp}var OM=e=>Object.fromEntries(Object.entries(e).map(([n,t])=>[n,t?{geometry:Qi(t),atlas:t.userData.atlas??null,...t.userData.blossomCell!=null?{blossomCell:t.userData.blossomCell}:{},...t.userData.cardCorners!=null?{cardCorners:t.userData.cardCorners}:{},...t.userData.leafEnds?{leafEnds:t.userData.leafEnds}:{}}:null]));function gc(e){return Object.fromEntries(Object.entries(e).map(([n,t])=>{if(!t)return[n,null];let r=oc(t.geometry);return t.atlas&&(r.userData.atlas=t.atlas),t.blossomCell!=null&&(r.userData.blossomCell=t.blossomCell),t.cardCorners!=null&&(r.userData.cardCorners=t.cardCorners),t.leafEnds&&(r.userData.leafEnds=Uint32Array.from(t.leafEnds)),[n,r]}))}var HM=0;function _m(e,n){return Uc(_c(e,function*(){return n()}))}function*_c(e,n){let t=zn?.find(e,mo());if(t&&++HM===2&&!zn.changed&&(zn=null),t)return t.map(o=>o.map(gc));let r=yield*n();return zn?.keep(e,mo(),r.map(o=>o.map(OM))),r}function J3(){let e=mo(),n=En||zn?.has("tree shapes",e)?0:ot.reduce((r,o,i)=>r+Ua(i),0)+ot.length,t=!ar||un||zn?.has("low tree shapes",e)?0:ot.length;return n+t}function*eC(){if(!En){let e=yield*_c("tree shapes",xm);En??=e}if(ar&&!un){let e=yield*_c("low tree shapes",Pm);un??=e}BM()}function BM(){let e=zn;zn=null,e?.changed&&Mp(e)}function ba(){return En??=_m("tree shapes",vm),En}function vm(){return Uc(xm())}function*xm(){let e=yield*GM();if(Rt)for(let n of e)for(let t of n)t?.cardsClose&&Fl(t.cardsClose);return e}var tC=()=>ba();function Ic(e,n,t,r){let o=lf(e,n);return t[o]??He(r+e*997+n*31)}function Uc(e){for(;;){let n=e.next();if(n.done)return n.value}}function*GM(){let e=He(334494),n=He(334495),t=He(334496),r=So(),o=ot.map(()=>[]),i=(a,s,l,c)=>{let f=Ic(s,c,[e,n,t],334512),u=Mn[a],d=Rt?He(790622+ot.indexOf(a)*997+c*31):null;if(Lc(a)){let B=Bn[u.tex]??0,I=fo(l.trunk,u.trunk,u.tex),V=Pe?tb(l,B):null,X=l.tiers.map(([Ke,,q,te,ve])=>[te,q,ve,Ke]),K={trunk:V?We([I,V]):I,crown:Cr(uc(l.tiers,f),u.texture),cards:Pe?cc(a,s,c,Kt(uo(l.tiers,f,{under:1}),X),l.tiers,{under:1},1):null};if(Rt&&Eo.has(s)&&!Dc(l)&&(K.cardsHeart=cc(a,s,c,Kt(uo(fi(l.tiers,s),ma(s,c),{under:1,every:1/pa(s)}),X),l.tiers,{under:1},2)),!d)return K;let Q=fo(l.trunk,u.trunk,u.tex,!0);K.trunkNear=V?We([Q,V]):Q;let ge=QM(),xe=Eo.has(s),De=xe?fi(l.tiers,s):l.tiers,$e=xe?ge.every/(Qo.coreCardsOf[s]??Qo.coreCards):ge.every;return{...K,limbs:Gp(K.trunk,eb({...l,tiers:De},d,B)),cardsClose:cc(a,s,c,Kt(uo(De,d,{...ge,every:$e,deep:rr.deep,under:1}),X),l.tiers,{...ge,every:$e*1.3,deep:rr.deep,under:1},3)}}if(l.snag)return{trunk:fo(l.trunk,null,"furrowed",!1,!0),crown:null,cards:null,limbs:d?nb(l.trunk,d,Bn.furrowed??0):null};let h=a==="willow"?l.spheres.slice(0,l.spheres.length-l.curtain):l.spheres,g=cm(l,h),S=g.leafy,p=Pe&&g.heart.length?Kt(fm(g.heart,He(24081+s*997+c*31)),h):null,m=a==="leaf"&&gm.has(c)?["plane","plane"]:[u.trunk,u.tex],x=a==="birch"?mc:Pr,E=a==="birch",_=d?Sm(l.trunk,S,d,Bn[m[1]]??0,E?.85:null,He(32284+ot.indexOf(a)*997+c*31),{plain:!E,limbs:!E}):null,M=Rt&&fr.has(s)?ma(s,c):null,T=Pe&&u.ends?{...Wo,...u.ends}:null,A={},v=B=>T?Kt(Tp(S,He(13313+s*997+c*31),Math.round(B*S.length),T,A),h):null,w=(B,I)=>{let V=u.boughs?VM(l.trunk,S,Bn[m[1]]??0,I):null;return V?We([B,V]):B},y=E?WM(l.trunk,S,m):w(fo(l.trunk,...m),!1),P=_?.geometry&&!E?w(fo(l.trunk,...m,!0),!0):null,D=(B,I)=>ib(um(B,p),B?v(I):null,Yt(a,c),T?.picture??Yt(a,c)),N=l.shell&&!l.tall,L=B=>N?B:Sc(s,B);Pe&&u.drawn&&x(S,u.drawn.cards,u.drawn.size,f,u.fill||0);let H=u.drawn?He(7855+s*997+c*31):f;return ob({trunk:y,trunkNear:P,crown:Cr(fa(Pe?S:h,f,!0,Pe?u.crownDetail??Fp:2,Pe?ha:null,Pe?Op:2),Yt(a,c)),cards:Pe?Kt(x(S,u.cards,u.size,H,u.fill||0,g.drop),h):null,limbs:P?Gp(y,_.geometry):_?.geometry??null,cardsClose:d?Kt(XM(L(S),x,ca(Math.round((u.closeCards??u.cards)*(yt?4.2:2.4)*(fr.has(s)?ga(s).cards:1))),Nc(u.size*(yt?.48:.64)*(fr.has(s)?ga(s).size:1)),d,u.fill||0,_.tips,g.drop),h):null,core:(d||M)&&fr.has(s)&&!E&&ur[Nn(s)].core<1?Cr(fa(L(S),d??M,!0,Pe?u.crownDetail??Fp:2,Pe?ha:null,Pe?Op:2),Yt(a,c)):null,cardsHeart:M?Kt(N?x(S,u.cards,u.size,M,u.fill||0,g.drop):x(Sc(s,S),Math.max(3,Math.round(u.cards*pa(s))),u.size*vc(s),M,u.fill||0,g.drop),h):null,strands:a==="willow"?sb(l,f):null,blossom:Pe?l.gorse?po(Pr(l.spheres.map(([B,I,V,X])=>[B,I,V,X*1.08]),Ec.cards,Ec.size,f),0):l.flowering?po(Pr(ym(l.spheres).map(([B,I,V,X])=>[B,I,V,X*1.12]),22,.65,f),0):s===dt.chestnut?rb(S,He(13258014+c*31)):s===dt.hawthorn?po(Pr(S.map(([B,I,V,X])=>[B,I,V,X*1.1]),or.cards,or.size,He(18997+c*31)),0):null:null},D,T??Wo)};for(let[a,s]of ot.entries())for(let[l,c]of r[s].entries())o[a].push(i(s,a,c,l)),yield;for(let[a,s]of o.entries())s.forEach((l,c)=>[l.cards,l.cardsClose,l.cardsHeart].forEach(f=>jo(f,Yt(ot[a],c)))),yield;return o}var kM=1,pa=e=>(Eo.has(e)?Qo.coreCardsOf[e]??Qo.coreCards:ga(e).cards)*kM,ma=(e,n)=>He(322087+e*997+n*31),vc=e=>ur[Nn(e)].core<1?ga(e).size:1,Bp={rings:2,sides:4},kn={tip:3,fork:2,small:1.4,out:[.72,.9],leaves:.35},zM={most:4,below:[2.4,4.2],thick:.5,tip:.32,into:.85,least:.3};function VM(e,n,t,r=!1,o=zM){if(!n.length)return null;let i=Math.min(...n.map(([,d,,h])=>d-h*.8)),a=n.filter(([d,h,g,S])=>Math.hypot(d,g)>S*.45&&h-S<i+2.5).map(d=>({l:d,a:Math.atan2(d[2],d[0])})).sort((d,h)=>d.a-h.a);if(!a.length)return null;let s=Math.min(o.most,a.length),l=Array.from({length:s},(d,h)=>a[Math.floor(h*a.length/s)].l),[c,f]=r?Rr.branch:[5,5],u=l.map(([d,h,g,S],p)=>{let m=Math.max(i*o.least,i-o.below[0]-(o.below[1]-o.below[0])*(p*.618%1)),x=Math.min(.95,m/e.height),E=Un(e,x),_=[d,h-S*o.into,g],M=[E[0]+(_[0]-E[0])*.35,E[1]+(_[1]-E[1])*.7,E[2]+(_[2]-E[2])*.35],T=v=>[0,1,2].map(w=>(1-v)*(1-v)*E[w]+2*v*(1-v)*M[w]+v*v*_[w]),A=Fr(e,x)*o.thick;return bt(T,v=>A*(1-(1-o.tip)*v),c,f,null,t,{under:v=>Ma(.45+.55*v)})});return We(u)}function Gp(e,n){let t=We([e,n]);return t.userData.trunk=(e.index?e.index.count:e.attributes.position.count)/3,t}function WM(e,n,t){let r=Sm(e,n,null,Bn[t[1]]??0,.85,null,{plain:!0}).geometry,o=fo(e,...t);return r?We([o,r]):o}function Sm(e,n,t,r,o,i,{plain:a=!1,limbs:s=!0}={}){let f=[],u=[],d=o==null?null:()=>o,h=(g,S,p,m,x,E,_)=>{let[M,T,A,v]=n[S];for(let w=0;w<x;w++){let y=p+(x>1?(w/(x-1)-.5)*2*m:0)+(i()-.5)*.6,P=E[0]+i()*(E[1]-E[0]),D=v*(kn.out[0]+i()*(kn.out[1]-kn.out[0])),N=Math.sqrt(1-P*P)*D,L=[M+Math.cos(y)*N,T+P*D,A+Math.sin(y)*N];f.push(bt(ho(g,L),H=>Math.max(.008,_*(1-.7*H)),1,3,d,r)),u.push([...L,S])}};for(let[g,[S,p,m,x]]of n.entries()){let E=df(e,[S*1,p*1,m*1]);if(!E)continue;let{at:_,end:M,r0:T}=E;if(a){f.push(bt(_,I=>Math.max(.025,T*(1-.75*I)),Bp.rings,Bp.sides,d,r));continue}s&&f.push(bt(_,I=>Math.max(.025,T*(1-.75*I)),3,5,d,r));let A=_(.65),v=t()*Math.PI*2,w=[M[0]+Math.cos(v)*x*1*.6,M[1]+x*1*(.2+t()*.4),M[2]+Math.sin(v)*x*1*.6];f.push(bt(I=>[0,1,2].map(V=>A[V]+(w[V]-A[V])*I),I=>Math.max(.015,T*.4*(1-.7*I)),2,4,d,r));let y=_(.35),P=v+Math.PI*(.7+t()*.6),D=[M[0]+Math.cos(P)*x*1*.75,M[1]-x*1*(.15+t()*.25),M[2]+Math.sin(P)*x*1*.75],N=I=>[0,1,2].map(V=>y[V]+(D[V]-y[V])*I+(V===1?Math.sin(I*Math.PI)*x*.25:0));f.push(bt(N,I=>Math.max(.015,T*.5*(1-.7*I)),3,4,d,r));let L=x*1<kn.small?1:0,H=Math.max(.012,T*.22);h(M,g,i()*Math.PI*2,Math.PI*(1-1/kn.tip),kn.tip-L,[.35,.85],H),h((I=>[0,1,2].map(V=>A[V]+(w[V]-A[V])*I))(.55+i()*.3),g,v,.7,kn.fork-L,[0,.5],H*.8),h(N(.55+i()*.3),g,P,.7,kn.fork-L,[-.45,.1],H*.8)}return{geometry:f.length?We(f):null,tips:u}}function XM(e,n,t,r,o,i,a,s=null){let l=[];return e.forEach((c,f)=>{let u=a.filter(g=>g[3]===f),d=Array.isArray(t)?t[f]:t,h=u.length?Math.max(1,Math.round(d*kn.leaves/u.length)):0;l.push(n([c],d-h*u.length,r,o,i,s?(g,S,p,m)=>s(f,S,p,m):null)),h&&l.push($M(c,u,h,r,o))}),We(l)}function $M(e,n,t,r,o){let[i,a,s,l]=e,c=[];for(let[f,u,d]of n)for(let h=0;h<t;h++){let g=r*l*(.7+o()*.45),S=new J(f+(o()-.5)*g*1.4,u+(o()-.5)*g,d+(o()-.5)*g*1.4),m=S.clone().sub(new J(i,a,s)).normalize().clone().add(new J(o()-.5,o()-.5,o()-.5).multiplyScalar(.9)).normalize(),x=new Lt(g,g),E=new Qt().setFromUnitVectors(new J(0,0,1),m);E.multiply(new Qt().setFromAxisAngle(new J(0,0,1),o()*Math.PI*2)),x.applyQuaternion(E),x.translate(S.x,S.y,S.z);let _=x.attributes.position,M=x.attributes.normal;for(let T=0;T<_.count;T++){let A=new J(_.getX(T)-i,_.getY(T)-a,_.getZ(T)-s).normalize();M.setXYZ(T,A.x,A.y,A.z)}c.push(x)}return dn(We(c),c.length,o,{low:3,high:8.5})}var Ta={more:1.6},ni=Rt&&!!On(Vt("effects",{}),ft).fineleaves,ca=e=>ni?Math.max(1,Math.round(e*Ta.more)):e,Nc=e=>ni?e/Math.sqrt(Ta.more):e,Dn={cards:{ultra:{end:18,side:12,inner:8,size:.8},high:{end:11,side:7,inner:5,size:1}},out:.5,inner:.8,under:.86,coreCards:.6,coreSize:1.15,birch:{cards:{ultra:{end:25,side:17,inner:12,size:.46},high:{end:20,side:14,inner:10,size:.62}},coreCards:.55,coreSize:1.1},poplar:{cards:{ultra:{end:14,side:9,inner:7,size:.62},high:{end:9,side:6,inner:4,size:.78}},coreCards:.6,coreSize:1.15,style:"upright"},bush:{cards:{ultra:{end:7,side:5,inner:4,size:.36},high:{end:5,side:3,inner:3,size:.46}},coreCards:.7,coreSize:1.05,style:"shell"},willow:{cards:{ultra:{end:5,side:4,inner:3,size:.62},high:{end:4,side:3,inner:2,size:.78}},coreCards:.65,coreSize:1.1,style:"curtain"},small:{cards:{ultra:{end:12,side:8,inner:6,size:.5},high:{end:8,side:5,inner:4,size:.62}},coreCards:.62,coreSize:1.12}},Qo={cards:{ultra:{end:7,side:4,inner:4,size:1.15},high:{end:4,side:3,inner:3,size:1.4}},coreCards:.7,coreCardsOf:{[dt.scots]:.8,[dt.column]:.95}},wa=e=>e==="conifer"?Qo:Dn[e]??Dn,KM=(e="broad")=>{let n=wa(e).cards[yt?"ultra":"high"];return ni?{...n,end:ca(n.end),side:ca(n.side),inner:ca(n.inner),size:Nc(n.size)}:n},ga=e=>{let n=wa(Nn(e));return{cards:n.coreCards,size:n.coreSize}},ia={};function xc(e="broad"){if(ia[e])return ia[e];let n=Na(e),t=KM(e),r=ur[e].radius,o=e==="birch",i=e==="conifer",a=e==="snag",s=Bn[o?"birch":i?"plates":"furrowed"]??0,l=n.map(f=>{let[u,d,h]=f.branch,g=m=>[0,1,2].map(x=>(1-m)*(1-m)*u[x]+2*m*(1-m)*d[x]+m*m*h[x]),S=o?()=>.85:null,p=[bt(g,m=>r.base+(r.tip-r.base)*m,3,o||a?3:4,S,s)];for(let[m,x]of f.twigs)p.push(bt(ho(m,x),E=>r.twig+(r.twigTip-r.twig)*E,1,3,S,s));return We(p)}),c=a?{}:Mm(e,t,Em[e]??65372);for(let f of Object.values(c))for(let u of f)Fl(u);return ia[e]={bark:l,leaves:c},ia[e]}var Em={birch:728924,conifer:790364,poplar:40796,bush:745308,willow:16220,small:5922652};function Mm(e,n,t){let r=new Set;for(let a of Br)if(Nn(a)===e)for(let s=0;s<So()[ot[a]].length;s++)r.add(Yt(ot[a],s));let o=e==="birch"?"cloud":wa(e).style??"shell",i=Na(e).map((a,s)=>e==="conifer"?jM(a,n,He(t+s*131)):o==="curtain"?ZM(a,n,He(t+s*131)):qM(a,n,He(t+s*131),o));return Object.fromEntries([...r].map(a=>[a,i.map(s=>jo(Object.assign(s.clone(),{userData:{}}),a))]))}var Fc=(e,n,t)=>e.counts?e.counts[n]??0:n===0?e.end:n===t-1?e.inner:e.side,YM={mid:{counts:[3,2,2,1],grow:1.2,spread:[.15,.65],bush:{counts:[2,1,1,1],grow:1},willow:{counts:[2,1,1,0]},conifer:{counts:[2,1,1,1],grow:1}},far:{counts:[1,1,0,0],grow:1.25,spread:[0,.35],willow:{counts:[1,1,0,0],grow:1.2},conifer:{counts:[1,1,0,0],grow:1.1}}},aa={};function _a(e,n="mid"){let t=`${e}:${n}`;if(aa[t])return aa[t];let r=YM[n],o=r[e]??{},i=wa(e).cards.high,a=o.grow??r.grow,s={counts:o.counts??r.counts,spread:o.spread??r.spread,size:i.size*a};return aa[t]={leaves:e==="snag"?{}:Mm(e,s,((Em[e]??65372)^(n==="far"?4002:1053))>>>0)},aa[t]}function qM(e,n,t,r="shell"){let o=r==="cloud",i=r==="upright",a=new J(...e.branch[0]),s=[],l=[],c=new J,f=new J,u=new J;e.clumps.forEach(([p,m,x,E],_)=>{let M=Fc(n,_,e.clumps.length);c.set(p,m,x),u.copy(c).sub(a).normalize();for(let T=0;T<M;T++){let A=(T+.5)/M,v=Math.acos(1-2*A)+(t()-.5)*.4,w=T*2.39996+t()*.7,y=new J(Math.sin(v)*Math.cos(w),Math.cos(v),Math.sin(v)*Math.sin(w)),P=n.size*(.8+t()*.5),D=new Lt(P,o?P*(.8+t()*.3):P),N=new Qt().setFromUnitVectors(new J(0,0,1),y);N.multiply(new Qt().setFromAxisAngle(new J(0,0,1),t()*Math.PI*2)),D.applyQuaternion(N);let L=y.clone().multiplyScalar(E*(n.spread?n.spread[0]+(n.spread[1]-n.spread[0])*(o?Math.sqrt(t()):t()):o?.15+.85*Math.sqrt(t()):.3+t()*.7)).add(c);o&&(L.y=m+(L.y-m)*1.8),i&&(L.y=m+(L.y-m)*1.5),D.translate(L.x,L.y,L.z);let H=D.attributes.position,B=D.attributes.normal;for(let I=0;I<H.count;I++)o?f.set(H.getX(I)-p,(H.getY(I)-m)*.5+.45*E,H.getZ(I)-x).normalize().lerp(u,Dn.out*.6).normalize():f.set(H.getX(I)-p,H.getY(I)-m,H.getZ(I)-x).normalize().lerp(u,Dn.out).normalize(),B.setXYZ(I,f.x,f.y,f.z);s.push(D),l.push(_)}});let d=dn(We(s),s.length,t,{low:3,high:8.5}),h=d.attributes.position,g=d.attributes.color,S=h.count/s.length;for(let p=0;p<h.count;p++){let[m,x,E]=e.clumps[l[Math.floor(p/S)]];c.set(m,x,E),u.copy(c).sub(a).normalize(),f.set(h.getX(p)-m,h.getY(p)-x,h.getZ(p)-E).normalize();let _=(Dn.inner+(1-Dn.inner)*(.5+.5*f.dot(u)))*(Dn.under+(1-Dn.under)*(.5+.5*f.y));g.setXYZ(p,g.getX(p)*_,g.getY(p)*_,g.getZ(p)*_)}return d}function ZM(e,n,t){let r=new J(...e.branch[0]),o=[];return e.clumps.forEach(([i,a,s,l],c)=>{let f=Fc(n,c,e.clumps.length),u=Math.atan2(s-r.z,i-r.x);for(let d=0;d<f;d++){let h=u+(d-(f-1)/2)*.45+(t()-.5)*.3,g=i+Math.cos(h)*l*(.3+t()*.5),S=s+Math.sin(h)*l*(.3+t()*.5),p=n.size*(.85+t()*.3),m=p*1.15,x=2+Math.floor(t()*2),E=a+l*(.4+t()*.4);for(let _=0;_<x;_++){let M=new Lt(p*(1-_*.12),m);M.translate(0,E-m/2,0),M.rotateY(-h+Math.PI/2);let T=l*.12*_;M.translate(g+Math.cos(h)*T,0,S+Math.sin(h)*T);let A=M.attributes.normal;for(let v=0;v<A.count;v++){let w=new J(Math.cos(h),.25,Math.sin(h)).normalize();A.setXYZ(v,w.x,w.y,w.z)}o.push(M),E-=m*.82}}}),dn(We(o),o.length,t,{low:.4,high:7})}function jM(e,n,t){let r=new J(...e.branch[0]),o=[],i=new J,a=new J;e.clumps.forEach(([u,d,h,g],S)=>{let p=Fc(n,S,e.clumps.length);i.set(u-r.x,0,h-r.z).normalize();let m=Math.atan2(i.z,i.x);for(let x=0;x<p;x++){let E=n.size*(.8+t()*.4),_=new Lt(E,E*.8);_.rotateX(-Math.PI/2+.45+t()*.25),_.translate(0,0,E*.2),_.rotateY(-(m+(t()-.5)*1.1)+Math.PI/2);let M=t()*Math.PI*2,T=g*(n.spread?n.spread[0]+(n.spread[1]-n.spread[0])*Math.sqrt(t()):Math.sqrt(t()));_.translate(u+Math.cos(M)*T,d+(t()-.6)*g*.5,h+Math.sin(M)*T);let A=_.attributes.position,v=_.attributes.normal;for(let w=0;w<A.count;w++)a.set(A.getX(w)-r.x,0,A.getZ(w)-r.z).normalize(),a.y=.6,a.normalize(),v.setXYZ(w,a.x,a.y,a.z);o.push(_)}});let s=dn(We(o),o.length,t,{low:1,high:10}),l=s.attributes.position,c=s.attributes.color,f=Math.max(.001,...e.clumps.map(([u,,d])=>Math.hypot(u-r.x,d-r.z)));for(let u=0;u<l.count;u++){let d=Math.min(1,Math.hypot(l.getX(u)-r.x,l.getZ(u)-r.z)/f),h=Dn.inner+(1-Dn.inner)*d;c.setXYZ(u,c.getX(u)*h,c.getY(u)*h,c.getZ(u)*h)}return s}function Sc(e,n){return fr.has(e)?n.map(([t,r,o,i])=>[t,r,o,i*ur[Nn(e)].core]):n}var fc=new Map;function bm(e,n,t,r,o){let i=Nn(e.kind),a=ur[i],s=So()[n][e.shape],l={close:[],near:[],far:[]};if(i==="snag"){let x=xc(i).bark;for(let E of mf(s,e.seed))l.near.push({role:"trunk",geometry:x[E.kit],matrix:e.matrix.clone().multiply(new Jt().fromArray(E.matrix)),color:t.color,key:t.key});return l}let c=s.tiers?s.tiers.map(([x,,E,_,M])=>[_,E,M,x]):uf(s),f=`${e.kind}:${e.shape}`;fc.has(f)||fc.set(f,Tm(c));let u=fc.get(f),d=Yt(n,e.shape),h=o?xc(i):null,g=_a(i,"mid").leaves[d],S=_a(i,"far").leaves[d],p=new Jt,m=i==="conifer"?pf({trunk:s.trunk,tiers:s.tiers,plates:Dc(s)},e.seed,{kind:e.kind,toward:e.open}):hf({trunk:s.trunk,dome:c},e.seed,{kind:e.kind,toward:e.open});for(let x of m){let E=e.matrix.clone().multiply(p.fromArray(x.matrix)),[_,M,T]=x.clumps[0],A=wm(u,_,M,T),[v,w,y]=u.tints?Am(u,_,M,T):[1,1,1],P=1+x.shade*a.shade.light,D=x.shade*a.shade.warm,N=r.color.clone();N.setRGB(N.r*A*v*P*(1+D),N.g*A*w*P,N.b*A*1.03*y*P*(1-D)),h&&(l.close.push({role:"limbs",geometry:h.bark[x.kit],matrix:E,color:t.color,key:t.key}),l.close.push({role:"cardsClose",geometry:h.leaves[d][x.kit],matrix:E,color:N,key:r.key})),l.near.push({role:"cards",geometry:g[x.kit],matrix:E,color:N,key:r.key}),l.far.push({role:"far",geometry:S[x.kit],matrix:E,color:N,key:r.key})}return l}var rr={arms:[5,9],reach:[.72,.88],cards:{ultra:{every:1/3,grow:.6},high:{every:1/2,grow:.72}},deep:[.3,.78]},QM=()=>{let e=rr.cards[yt?"ultra":"high"];return ni?{...e,every:e.every/Ta.more,grow:Nc(e.grow)}:e};function JM(e){let n=[0];for(let r=1;r<e.length;r++)n.push(n[r-1]+Math.hypot(e[r][0]-e[r-1][0],e[r][1]-e[r-1][1],e[r][2]-e[r-1][2]));let t=n.at(-1)||1;return r=>{let o=Math.min(1,Math.max(0,r))*t,i=1;for(;i<e.length-1&&n[i]<o;)i++;let a=(o-n[i-1])/(n[i]-n[i-1]||1);return[0,1,2].map(s=>e[i-1][s]+(e[i][s]-e[i-1][s])*a)}}var ho=(e,n)=>t=>[0,1,2].map(r=>e[r]+(n[r]-e[r])*t);function eb(e,n,t){let{trunk:r,tiers:o}=e,i=[],a=Un(r,1);for(let[s,l,c,f,u]of o){let d=c-l*.3,h=!e.plates&&d<=a[1]?Un(r,Math.max(0,d/r.height)):[f,d,u],g=Math.round(Math.min(rr.arms[1],Math.max(rr.arms[0],s*2.4))),S=n()*Math.PI*2,p=Math.min(.09,.03+s*.018);for(let m=0;m<g;m++){let x=S+m/g*Math.PI*2+(n()-.5)*.5,E=s*(rr.reach[0]+n()*(rr.reach[1]-rr.reach[0])),_=[f+Math.cos(x)*E,d-l*(.1+n()*.1),u+Math.sin(x)*E],M=[h[0]+(_[0]-h[0])*.45,Math.max(h[1],_[1])+l*.08,h[2]+(_[2]-h[2])*.45],T=A=>[0,1,2].map(v=>(1-A)*(1-A)*h[v]+2*A*(1-A)*M[v]+A*A*_[v]);if(i.push(bt(T,A=>Math.max(.012,p*(1-.8*A)),2,3,null,t)),n()<.7){let A=T(.5),v=x+(n()<.5?-1:1)*(.5+n()*.4),w=E*.35;i.push(bt(ho(A,[A[0]+Math.cos(v)*w,A[1]-l*.06,A[2]+Math.sin(v)*w]),y=>Math.max(.01,p*.45*(1-.7*y)),1,3,null,t))}}}return We(i)}function tb(e,n){let{trunk:t,tiers:r}=e;if(e.plates)return null;let o=Un(t,1),i=r.reduce((c,f)=>f[2]+f[1]*.5>c[2]+c[1]*.5?f:c),a=[o,...[...r].sort((c,f)=>c[2]-f[2]).filter(c=>c[2]>o[1]+.3).map(([,,c,f,u])=>[f,c,u])],s=i[2]+i[1]*.2;if(s>a.at(-1)[1]+.3&&a.push([i[3],s,i[4]]),a.length<2)return null;let l=Fr(t,1);return bt(JM(a),c=>Math.max(.02,l*(1-.85*c)),Math.max(2,(a.length-1)*2),6,null,n)}function nb(e,n,t){let r=[];for(let s of e.branches){let l=n()<.6?2:1;for(let c=0;c<l;c++){let f=.55+n()*.3,u=Or(e,s,f),d=s.b+(n()-.5)*1.6,h=s.len*(.18+n()*.12),g=[u[0]+Math.cos(d)*h*.6,u[1]+h*(.6+n()*.35),u[2]+Math.sin(d)*h*.6],S=Hr(s,f)*.55;r.push(bt(ho(u,g),p=>Math.max(.012,S*(1-.75*p)),2,4,null,t))}}let o=3+Math.floor(n()*3);for(let s=0;s<o;s++){let l=.15+n()*.6,c=Un(e,l),f=n()*Math.PI*2,u=Fr(e,l),d=u+.15+n()*.3;r.push(bt(ho(c,[c[0]+Math.cos(f)*d,c[1]+d*(.2+n()*.4),c[2]+Math.sin(f)*d]),h=>u*.35*(1-.5*h),2,5,null,t))}let i=Un(e,1),a=3+Math.floor(n()*3);for(let s=0;s<a;s++){let l=s/a*Math.PI*2+n()*.6,c=[i[0]+Math.cos(l)*e.r1*.6,i[1]-.15,i[2]+Math.sin(l)*e.r1*.6],f=.2+n()*.3;r.push(bt(ho(c,[c[0]+Math.cos(l)*.06,c[1]+f,c[2]+Math.sin(l)*.06]),u=>Math.max(.006,e.r1*.35*(1-u)),2,3,null,t))}return We(r)}var Lr={heart:.62,under:.72,round:.5,patch:.09};function Tm(e){let n=0,t=0,r=0;for(let[l,c,f]of e)n+=l/e.length,t+=c/e.length,r+=f/e.length;let o=0,i=1/0,a=-1/0;for(let[l,c,f,u]of e)o=Math.max(o,Math.hypot(l-n,c-t,f-r)+u),i=Math.min(i,c-u),a=Math.max(a,c+u);let s=Lr.patch&&e.length>1?e.map(([l,c,f])=>{let d=(Math.abs(Math.sin(l*12.9898+c*78.233+f*37.719)*43758.5453)%1*2-1)*Lr.patch;return[1+d*1.2,1+d*.5,1-d*1.4]}):null;return{cx:n,cy:t,cz:r,reach:o,lo:i,hi:a,tints:s,dome:e}}function wm(e,n,t,r){let o=Math.min(1,Math.hypot(n-e.cx,t-e.cy,r-e.cz)/(e.reach||1)),i=Math.min(1,Math.max(0,(t-e.lo)/(e.hi-e.lo||1)));return(Lr.heart+(1-Lr.heart)*o**1.5)*(Lr.under+(1.08-Lr.under)*i)}function Am(e,n,t,r){let o=0,i=1/0;for(let a=0;a<e.dome.length;a++){let s=e.dome[a],l=s[3]||1,c=n-s[0],f=t-s[1],u=r-s[2],d=(c*c+f*f+u*u)/(l*l);d<i&&(i=d,o=a)}return e.tints[o]}function Kt(e,n){if(!e||!n.length)return e;let t=Tm(n),r=e.attributes.position,o=e.attributes.color;for(let a=0;a<r.count;a++){let s=wm(t,r.getX(a),r.getY(a),r.getZ(a));o.setXYZ(a,Math.min(1,o.getX(a)*s),Math.min(1,o.getY(a)*s),Math.min(1,o.getZ(a)*s*1.03))}if(t.tints)for(let a=0;a<r.count;a++){let[s,l,c]=Am(t,r.getX(a),r.getY(a),r.getZ(a));o.setXYZ(a,Math.min(1,o.getX(a)*s),Math.min(1,o.getY(a)*l),Math.min(1,o.getZ(a)*c))}let i=e.attributes.normal;if(i){let a=new J,s=new J;for(let l=0;l<r.count;l++)s.set(r.getX(l)-t.cx,r.getY(l)-t.cy,r.getZ(l)-t.cz).normalize(),a.set(i.getX(l),i.getY(l),i.getZ(l)).lerp(s,Lr.round).normalize(),i.setXYZ(l,a.x,a.y,a.z)}return e}function po(e,n,t=128*Sn){if(!e||e.userData.blossomCell!=null)return e;let r=e.attributes.uv,o=.5/t;for(let i=0;i<r.count;i++)r.setX(i,(n+o+r.getX(i)*(1-2*o))/yc);return r.needsUpdate=!0,e.userData.blossomCell=n,e}var Aa={most:24,apart:1.25,from:.12,out:1.07,height:1.12,width:.62,sunk:.12,lean:.22,share:.8,pink:.14,lit:.55,low:.74};function rb(e,n){let t=Aa,r=[];for(let[l,c,f,u]of e){let d=Math.max(6,Math.round(u*u*3.2));for(let h=0;h<d;h++){let g=t.from+(1-t.from)*((h+n())/d),S=h*2.39996+n()*.8,p=Math.sqrt(Math.max(0,1-g*g)),m=[p*Math.cos(S),g,p*Math.sin(S)],x=[l+m[0]*u*t.out,c+m[1]*u*t.out,f+m[2]*u*t.out];e.some(([E,_,M,T])=>(E!==l||_!==c||M!==f)&&Math.hypot(x[0]-E,x[1]-_,x[2]-M)<T*1.04)||r.push({at:x,dir:m,pick:n()})}}r.sort((l,c)=>l.pick-c.pick);let o=[],i=Math.round(t.most*Math.min(4,Math.max(1,e.length/19)));for(let l of r){if(o.length>=i)break;o.every(c=>Math.hypot(c.at[0]-l.at[0],c.at[1]-l.at[1],c.at[2]-l.at[2])>=t.apart)&&o.push(l)}if(!o.length)return null;let a=new J(0,1,0),s=[];for(let{at:l,dir:c}of o){let f=.85+n()*.35,u=n()*Math.PI,d=new J(c[0],0,c[2]),h=d.lengthSq()>1e-6?new J().crossVectors(a,d.normalize()):new J(1,0,0),g=new Qt().setFromAxisAngle(h.normalize(),t.lean*(1-c[1])),S=new J(c[0]*t.lit,1,c[2]*t.lit).normalize(),p=(.9+n()*.1)*(t.low+(1-t.low)*c[1]);for(let m of[0,Math.PI/2]){let x=new Lt(t.width*f,t.height*f);x.translate(0,t.height*f*.5-t.sunk,0),x.rotateY(u+m),x.applyQuaternion(g),x.translate(l[0],l[1],l[2]);let E=x.attributes.normal;for(let _=0;_<E.count;_++)E.setXYZ(_,S.x,S.y,S.z);x.setAttribute("color",new Ue(new Float32Array(E.count*3).fill(p),3)),s.push(x)}}return po(We(s),1)}function ob(e,n,t){return e.cards&&(e.cards=n(e.cards,t.near)),e.cardsHeart&&(e.cardsHeart=n(e.cardsHeart,t.near)),e.cardsClose&&(e.cardsClose=n(e.cardsClose,t.close)),e}function ib(e,n,t,r){if(!e||!n)return e;jo(e,t),jo(n,r),da(e),pM(da(n),r);let o=We([e,n]);return o.userData.atlas=t,o.userData.cardCorners=e.attributes.position.count,o}var or={cards:5,size:.36,may:.9,pink:.12,haws:.55,autumn:.85,dull:.5};function ab(e,n,t){if(e===dt.chestnut){let r=He(n^13258014);return{color:Rm(r),on:(t==="summer"||t==="spring")&&r()<Aa.share}}if(e===dt.hawthorn){let r=He(n^18997),o=new ye;return t==="spring"?(r()<or.pink?o.setHSL(.94+r()*.03,.5,.82):o.setHSL(.14,.2+r()*.15,.93),{color:o,on:r()<or.may}):(o.setHSL((.985+r()*.03)%1,.62+r()*.12,(.36+r()*.07)*or.dull),{color:o,on:r()<(t==="autumn"?or.autumn:or.haws)})}return null}function Rm(e,n=new ye){return e()<Aa.pink?n.setHSL(.955+e()*.03,.5+e()*.15,.7+e()*.06):n.setHSL(.13+e()*.03,.3+e()*.2,.9+e()*.04)}function ym(e){let n=e.reduce((t,r)=>t+r[1],0)/e.length;return e.filter(t=>t[1]>=n-.05)}function sb(e,n){let t=[],r=e.spheres.slice(0,e.spheres.length-e.curtain);for(let[o,i,a,s]of r){let l=Math.atan2(a,o),c=7;for(let f=0;f<c;f++){let u=l+(f-(c-1)/2)*.24+(n()-.5)*.2,d=o+Math.cos(u)*s*(.5+n()*.28),h=a+Math.sin(u)*s*(.5+n()*.28),g=i+s*(.2+n()*.35),S=g-(.4+n()*.45),p=n()<.4?S*(.28+n()*.3):S,m=g-p;if(p<1.2)continue;let x=.95+n()*.5,E=new Lt(x,p,1,5),_=E.attributes.position,M=s*(.18+n()*.3);for(let w=0;w<_.count;w++){let y=_.getY(w)/p+.5;_.setX(w,_.getX(w)*(.82+.35*y)),_.setZ(w,Math.sin((1-y)*Math.PI*.55)*M)}E.translate(0,(g+m)/2,0),E.rotateY(-u+Math.PI/2),E.translate(d,0,h);let T=E.attributes.uv,A=Math.max(2,p/.9);for(let w=0;w<T.count;w++)T.setY(w,T.getY(w)*A);let v=E.attributes.normal;for(let w=0;w<_.count;w++){let y=new J(_.getX(w),.25,_.getZ(w)).normalize();v.setXYZ(w,y.x,y.y,y.z)}t.push(E)}}return t.length?dn(We(t),t.length,n,{low:.4,high:7}):null}var $t={cardShare:.25,cardGrow:1.9,birchGrow:1.8,pineEvery:3,pineGrow:1.5,sides:6,rings:3};function lb(e,n,t,r=dt[e],o=0){let i=Mn[e],a=Bn[i.tex??"furrowed"]??0,s=e==="birch"||e==="beech"?hm:Ma,l=(H,B,I,V=1.05,X=s)=>bt(K=>Un(H,K),K=>Fr(H,K)*V,B,I,null,a,{under:X});if(n.snag){let H=n.trunk.branches.map(B=>bt(I=>Or(n.trunk,B,I),I=>Hr(B,I)*1.2,1,4,null,a));return{trunk:We([l(n.trunk,$t.rings,$t.sides,1.1,null),...H]),crown:null,cards:null}}let c=!!n.big,[f,u]=c?[2,3]:[$t.rings,$t.sides],d=n.trunk.branches.filter(H=>H.stem).map(H=>bt(B=>Or(n.trunk,H,B),B=>Hr(H,B)*1.05,f,u,null,a,{under:s})),h=d.length?We([l(n.trunk,f,u),...d]):l(n.trunk,f,u);if(Lc(e)){let H=n.tiers.map(([I,,V,X,K])=>[X,V,K,I]),B={trunk:h,crown:Cr(uc(n.tiers,t,$t.sides,!0),i.texture),cards:Pe?Kt(uo(n.tiers,t,{every:$t.pineEvery,grow:$t.pineGrow}),H):null};if(Rt&&Eo.has(r)&&!Dc(n)){let I=ma(r,o),V=fi(n.tiers,r);B.crownHeart=Cr(uc(V,I,$t.sides,!0),i.texture),B.cardsHeart=Kt(uo(V,I,{every:$t.pineEvery/pa(r),grow:$t.pineGrow}),H)}return B}let g=i.drawn??i,S=c?Math.round((g.cards??12)*kp.cardShare):Math.max(3,Math.round((g.cards??12)*$t.cardShare)),p=c?kp.cardGrow:$t.cardGrow,m=e==="willow"?n.curtain??0:0,x=n.spheres.slice(0,n.spheres.length-m),E=n.spheres.slice(n.spheres.length-m),_=cm(n,x),M=_.leafy,T=Pe&&_.heart.length?Kt(fm(_.heart,He(24082+r*997+o*31)),x):null,A=(H,B,I=t)=>Pr(H,B,g.size*p*(I===t?1:vc(r)),I,i.fill||0,H===M?_.drop:null),v=Pe?um(Kt(e==="birch"?mc(n.spheres,S+1,g.size*$t.birchGrow,t):E.length?We([A(M,S),A(E,Math.max(2,S>>1))]):A(M,S),x),T):null,w=e==="birch"&&Pe?null:Cr(fa(Pe?[...M,...E]:n.spheres,t,!0,Pe?0:1,Pe?ha:null),Yt(e,o));if(!Rt||!fr.has(r)||c)return{trunk:h,crown:w,cards:v};if(n.shell&&!n.tall)return{trunk:h,crown:w,cards:v,cardsHeart:v,crownHeart:w};let y=ma(r,o),P=Sc(r,M),D=Math.max(2,Math.round(S*pa(r))),N=Kt(e==="birch"?mc(P,D+1,g.size*$t.birchGrow*vc(r),y):E.length?We([A(P,D,y),A(E,Math.max(2,S>>1),y)]):A(P,D,y),M),L=e==="birch"||ur[Nn(r)].core>=1?null:Cr(fa([...P,...E],y,!0,0,ha),Yt(e,o));return{trunk:h,crown:w,cards:v,cardsHeart:N,crownHeart:L}}var kp={cardShare:.45,cardGrow:1.45},un=null;function Oc(){return un??=_m("low tree shapes",Cm),un}function Cm(){return Uc(Pm())}function*Pm(){let e=He(4004),n=He(4005),t=He(4006),r=So(),o=[];for(let[i,a]of ot.entries())o.push(r[a].map((s,l)=>lb(a,s,Ic(i,l,[e,n,t],64176),i,l))),yield;return o.forEach((i,a)=>i.forEach((s,l)=>[s.cards,s.cardsHeart].forEach(c=>jo(c,Yt(ot[a],l))))),Pe&&r.bush.forEach((i,a)=>{i.big&&i.gorse?o[dt.bush][a].blossom=po(Pr(i.spheres.map(([s,l,c,f])=>[s,l,c,f*1.08]),sa.cards,sa.size*Ec.size/.65,He(45327+a*31)),0):i.big&&i.flowering&&(o[dt.bush][a].blossom=po(Pr(ym(i.spheres).map(([s,l,c,f])=>[s,l,c,f*1.12]),sa.cards,sa.size,He(45327+a*31)),0))}),o}var sa={cards:8,size:1.1},Ec={cards:34,size:.3};function zp(e,n,t){let r=[["far",n.trunk,e.matrix,new ye(mt[Mn[t].bark]),"bark"]];if(n.cards){n.crown&&r.push(["far",n.crown,e.matrix,e.color.clone().multiplyScalar(Cc(t)),"crown"]);let o=Yt(t,e.shape);r.push(["far",n.cards,e.matrix,ti(e.color,o),go(o)])}else n.crown&&r.push(["far",n.crown,e.matrix,e.color,"crown"]);return n.blossom&&e.flowers!==!1&&r.push(["far",n.blossom,e.matrix,e.blossom,"blossom"]),r}var ar=!0;function nC(e){ar=!!e}function rC(){return ar}var[sr,Mc,Vp,Wp]=[Bi,xl,Ud,Nd].map(e=>It?Id(e):e),lr=sr[ft];_n(2,"3D trees to 220 m",e=>lr=e?sr.medium:sr.high,{of:"high"});var va=()=>!It&&!!Od[ft]&&lr===sr[ft];function oC(){return va()}var Hc=new Set;function iC(e){return e&&(Hc.add(e),e.visible=!Wu(),e)}_n(1.5,"no neighbour trees",e=>{Xu(e);for(let n of Hc)n.visible=!e},{of:"high"});var Lm=!1,Ra=!1,Bc=()=>!Rt||Lm?0:yt&&!Ra?Mc.ultra:Mc.high,cb=()=>Bc()?yt&&!Ra?Vp.ultra:Vp.high:0,fb=()=>yt&&!Ra?Wp.ultra:Wp.high,ub=()=>!It&&yt&&!!Fd.ultra&&Bc()===Mc.ultra;_n(2,"close-up trees to 45 m",e=>Ra=e,{of:"ultra"});_n(.75,"no close-up trees",e=>Lm=e,{of:"high"});_n(2,"simpler far trees",e=>{lr=e?sr.standard:sr.medium});_n(2.6,"3D trees only near the shot",e=>{lr=e?sr.least:sr.standard});var ya=.2;function Xp(e,n="cards"){let t=go(e)==="leaves"?[Xe.cols,Xe.rows]:[1,1];return em({map:hc(e),vertexColors:!0,alphaToCoverage:!0,alphaTest:ya},n,t)}function aC(e,n={}){return vo(db(e,n))}function*db(e,{groundY:n=()=>0,seed:t=11,shadows:r=!0,forms:o=null,farOnly:i=!1,front:a=null,own:s=null,facing:l=null}={}){let c=new Bs,f=Pe,u=i?null:ba(),d=i?Oc():null,h=new Qt,g=new Qt,S=new J(0,1,0),p=new J,m=[],x=up(e),E=(T,A)=>{let v=o?.[A]??gf(T),[w,y]=T,P=Number.isInteger(v.shape)?v.shape%((i?d:u)[v.kind]?.length??rf):0;h.setFromAxisAngle(S,v.yaw??0),g.setFromAxisAngle(p.set(Math.cos(v.leanA??0),0,Math.sin(v.leanA??0)),v.lean??0);let D=new Jt().compose(new J(w,n(w,y)-.2,y),g.clone().multiply(h),new J(v.w*(v.sx??1),v.h,v.w*(v.sz??1))),N=pm(v.thick??1),L=v.seed??Fa([w,y]),H=li(v.kind,v.shape),B=H&&cf(v.kind,v.shape),I=yr(B?"gorse":H?"scrub":ot[v.kind]??"leaf",He(L^29095)),V=He(L^2317)();if((v.kind===dt.leaf||v.kind===dt.oak)&&V<MM.share&&(I=yr("accent",He(L^11325015))),Ln&&bM.has(v.kind)){let fe=He(L^24229),Be=fe();Be<Ln.turn?I=yr("autumn",fe):Be<Ln.turn+Ln.brown?I=yr("dead",fe):Wl(I,"leaves")}let X=I.clone().offsetHSL(FM*(N-Np),f?0:.1,NM*(Np-N)),K=dp(fp(w,y),x[A]);X.offsetHSL(K.hue,K.sat,K.light);let Q=ab(v.kind,L,Ln?.name??"summer"),ge=Q?Q.color:yr("bush",He(L^11601232),new ye,B?TM:H?wM:dm),xe=!Q||Q.on,De=i?null:u[v.kind]?.[P],$e=De?[De.crown,De.cards,De.cardsHeart,Pe?De.strands:null,v.kind===dt.chestnut||v.kind===dt.hawthorn?null:De.blossom,De.crown?null:De.trunk]:[],Ke=De?$e.map(fe=>Pc(fe)):[{r:.65,y:.9}],q=!!De&&!(Rt&&Br.has(v.kind)),te={r:Math.max(0,...Ke.map(fe=>fe.r)),y:Math.max(0,...Ke.map(fe=>fe.y)),...q?{hull:$e.flatMap(fe=>fe?[...mm(fe)]:[])}:{}},ve=_f(v,te),Ne=n(w,y)-.2;return m.push({x:w,z:y,kind:ot[v.kind],width:v.w??1,seed:L}),{kind:v.kind,shape:P,matrix:D,color:X,thick:N,blossom:ge,flowers:xe,seed:L,open:v.open??null,crown:{x:w,z:y,r:ve.r,top:Ne+ve.top},height:ve.top}},_=[];for(let[T,A]of e.entries())Ot()&&(yield"the trees placed"),_.push(E(A,T));if(!i&&Rt&&Cn.on[ft]&&ar){let T=Bd(Float32Array.from(_.flatMap(A=>[A.crown.x,A.crown.z,A.height,A.crown.r])),{facing:l});_.forEach((A,v)=>A.buried=T[v]===1)}c.userData.crowns=_.map(T=>T.crown),c.userData.kinds={};for(let T of _)c.userData.kinds[ot[T.kind]]=(c.userData.kinds[ot[T.kind]]??0)+1;let M={leafMat:IM(new Rn({color:f?10135696:14476752,vertexColors:!0,...f?{side:qt}:{}}),f),cardMats:{leaves:Xp("leaf"),willow:Xp("willow","strands"),blossom:em({map:lm(),vertexColors:!0,alphaToCoverage:!0,alphaTest:ya})}};for(let T of Object.values(M.cardMats))T.userData.seeThrough="leaves";return f&&(M.leafMat.userData.seeThrough="leaves"),i||ar?yield*hb(c,_,u,M,r&&!i,i,a,s):bb(c,_,u,M,r),Pe&&!i&&(c.userData.feet=yield*gp(m,n)),c}function Dm(e,n,t){let r=[["trunk",n.trunk,e.matrix,new ye(mt[Mn[t].bark]),"bark"]];if(n.cards){t!=="birch"&&!Lc(t)&&r.push(["crown",n.crown,e.matrix,e.color.clone().multiplyScalar(Cc(t)),"crown"]);let o=Yt(t,e.shape);r.push(["cards",n.cards,e.matrix,ti(e.color,o),go(o)]),Pe&&n.strands&&r.push(["strands",n.strands,e.matrix,e.color.clone().lerp(new ye(1,1,.9),.4),"willow"]),n.blossom&&e.flowers!==!1&&r.push(["blossom",n.blossom,e.matrix,e.blossom,"blossom"])}else n.crown&&r.push(["crown",n.crown,e.matrix,e.color,"crown"]);return r}function*hb(e,n,t,r,o,i=!1,a=null,s=null){let l=Oc(),c=new Map,f=[];for(let h of n)Ot()&&(yield"the trees' parts"),f.push(Gm(h,t,l,i));let u=[...new Set(n.map(h=>h.kind))],d=h=>h==="bark"?Eb():h==="crown"?r.leafMat:r.cardMats[h];for(let h of f)for(let g of i?h.far:kc(h)){let S=c.get(g.key);S||c.set(g.key,S={key:g.key,material:d(g.key),geometries:new Map,parts:[]}),S.geometries.has(g.geometry)||S.geometries.set(g.geometry,-1),S.parts.push(g)}for(let h of c.values()){let g=gb(u).get(h.key),S=!!g&&[...h.geometries.keys()].every(x=>g.ids.has(x)),p=S?new Ea(h.parts.length,g,h.material):Im(h);if(S)for(let x of h.geometries.keys())h.geometries.set(x,g.ids.get(x));p.userData.role=(h.parts.find(x=>x.role!=="far")??h.parts[0]).role;let m=[];for(let x of h.parts){Ot()&&(yield"the trees laid in their batches");let E=p.addInstance(h.geometries.get(x.geometry));p.setMatrixAt(E,x.matrix),p.setColorAt(E,x.color),p.setVisibleAt(E,i||Sl(x.role,{boughs:!1},x)),x.mesh=p,x.id=E;let _=x.geometry.userData.leafEnds;_&&Gc(h.key)&&m.push({id:E,x:x.matrix.elements[12],y:x.matrix.elements[13],z:x.matrix.elements[14],ends:_})}Th(p,m),p.sortObjects=h.key==="crown"&&!Pe,p.castShadow=o&&h.key!=="blossom",h.key==="leaves"&&(p.customDepthMaterial=mM()),h.key==="blossom"&&(p.userData.blossom=!0),h.key==="bark"&&(p.userData.trunk=!0),e.add(p)}i||(e.userData.detail=new wc(e,n,f,a,s))}var Gc=e=>Rt&&e!=null&&e!=="bark"&&e!=="crown"&&e!=="willow"&&e!=="blossom";function Im(e){let n=0,t=0;if(Gc(e.key))for(let o of e.geometries.keys())Ol(o);if(e.key==="leaves")for(let o of e.geometries.keys())da(o);for(let o of e.geometries.keys())n+=o.attributes.position.count,t+=o.index?o.index.count:0;let r=new Ai(e.parts.length,n,Math.max(1,t),e.material);for(let o of e.geometries.keys())e.geometries.set(o,r.addGeometry(o));return r}var In=null,Jo=new Set,$p=new Set,Um=new Set,Nm=!1,Vn=new Set,Fm=ot.map((e,n)=>n);function*sC(e){Nm=!0;for(let t of e)Um.add(t);if(!In||!ar)return!1;let n=yield*bc(e);return ei.clear(),Sa(),n}var ei=new Map,Om={stored:0,made:0};async function lC(e){let n=e.filter(o=>Vn.has(o)&&!ei.has(o));if(!n.length)return 0;let t=await ic(ft,Gr(["tree shapes",mo()]),"shapes").catch(()=>null);if(!t)return 0;let r=mo();return pb(t.kept.get(t.partKey("tree shapes",r)),t.kept.get(t.partKey("low tree shapes",r)),n)}function pb(e,n,t){if(!Array.isArray(e))return 0;let r=i=>Array.isArray(i)?i.map(a=>Object.fromEntries(Object.entries(a).map(([s,l])=>[s,l?{...l,geometry:mb(l.geometry)}:null]))):null,o=0;for(let i of t)!Vn.has(i)||!Array.isArray(e[i])||(ei.set(i,{near:r(e[i]),low:r(n?.[i])}),o++);return o}var mb=e=>({...e,attributes:e.attributes.map(([n,t,...r])=>[n,t.slice(),...r]),index:e.index?e.index.slice():null});function cC(){let e=0;for(let{store:n}of In?.values()??[]){let t=n.geometry;for(let r of Object.values(t.attributes))e+=r.array.byteLength;t.index&&(e+=t.index.array.byteLength)}return e}function gb(e=Fm){return In?e.some(n=>!Jo.has(n))&&(vo(bc(e)),Sa()):(In=new Map,vo(bc([...Um,...e])),Sa()),In}function*bc(e){let n=[...new Set(e)].filter(r=>ot[r]!=null&&!Jo.has(r));if(!n.length)return!1;Hm(n);let t=Rt?[...new Set(n.filter(r=>Br.has(r)).map(Nn))].filter(r=>!$p.has(r)):[];yield"the kinds' shapes";for(let[r,o]of _b(n,t)){Ot()&&(yield"a batch of the kinds' shapes");let i=In.get(r),a=[...o].filter(s=>!i?.ids.has(s));if(a.length)try{if(i)vb(i,a,r);else{let s={key:r,geometries:new Map(a.map(l=>[l,-1])),parts:[null]};In.set(r,{store:Im(s),ids:s.geometries})}}catch(s){console.warn(`Trees: the ${r} shapes kept in each batch (${s.message})`)}}for(let r of n)Jo.add(r);for(let r of t)$p.add(r);return!0}function _b(e,n){let t=ba(),r=Oc(),o=new Map,i=(a,s)=>{o.has(a)||o.set(a,new Set),o.get(a).add(s)};for(let a of e)t[a].forEach((s,l)=>{for(let c of[!1,!0]){let f={kind:a,shape:l,matrix:new Jt,color:new ye,thick:1,blossom:new ye,seed:1,buried:c};for(let u of kc(Gm(f,t,r,!1)))i(u.key,u.geometry)}});for(let a of n)for(let s of[xc(a),_a(a,"mid"),_a(a,"far")]){if(s.bark)for(let l of s.bark)i("bark",l);for(let[l,c]of Object.entries(s.leaves))for(let f of c)i(go(l),f)}return o}function vb(e,n,t=null){let r=e.store,o=0,i=0;if(Gc(t))for(let a of n)Ol(a);if(t==="leaves")for(let a of n)da(a);for(let a of n)o+=a.attributes.position.count,i+=a.index?a.index.count:0;r.setGeometrySize(r._maxVertexCount+o,r._maxIndexCount+i);for(let a of n)e.ids.set(a,r.addGeometry(a))}var xa=(e,n)=>e.forEach((t,r)=>{for(let[o,i]of Object.entries(t)){let a=n[r]?.[o];if(!(!i||!a)){for(let[s,l]of Object.entries(a.attributes))i.setAttribute(s,l);a.index&&i.setIndex(a.index),i.userData.gone=!1,i.userData.idle=!1}}});function Hm(e){let n=e.filter(r=>Vn.has(r));if(!n.length)return;for(let r of n){let o=ei.get(r);ei.delete(r),!(!o?.near||un&&!o.low)&&(xa(En[r],o.near.map(gc)),un&&xa(un[r],o.low.map(gc)),Vn.delete(r),Om.stored++)}let t=n.filter(r=>Vn.has(r));t.length&&xb(t)}function xb(e){let n=vm(),t=Cm();for(let r of e)xa(En[r],n[r]),un&&xa(un[r],t[r]),Vn.delete(r),Om.made++}var Bm=!1;function fC(){Bm=!0,Sa()}function Sa(){if(!Bm||!In||!ar||!En)return;for(let n of En)for(let t of n)for(let r of[t.crown,t.cards,t.cardsHeart,t.strands,t.blossom,t.trunk])r&&(Pc(r),Rt||mm(r));let e=n=>{for(let[t,r]of Object.entries(n.attributes))n.setAttribute(t,new Ue(new r.array.constructor(0),r.itemSize,r.normalized));n.index&&n.setIndex(new Ue(new n.index.array.constructor(0),1))};for(let{ids:n}of In.values())for(let t of n.keys())t.userData.onShelf||(t.userData.onShelf=!0,e(t));for(let n of Jo)for(let t of[...En[n],...un?.[n]??[]])for(let r of Object.values(t))!r||r.userData.onShelf||r.userData.idle||(r.userData.idle=!0,e(r));if(Nm){for(let n of Fm)if(!(Jo.has(n)||Vn.has(n))){for(let t of[...En[n],...un?.[n]??[]])for(let r of Object.values(t))!r||r.userData.onShelf||r.userData.gone||r.userData.idle||(r.userData.gone=!0,e(r));Vn.add(n)}}}function uC(){Hm([...Vn]);for(let{store:e,ids:n}of In?.values()??[]){let t=e.geometry;for(let[r,o]of n){if(!r.userData.onShelf)continue;let i=e.getGeometryRangeAt(o);for(let[a,s]of Object.entries(t.attributes))r.setAttribute(a,new Ue(s.array.slice(i.vertexStart*s.itemSize,(i.vertexStart+i.vertexCount)*s.itemSize),s.itemSize,s.normalized));t.index&&r.setIndex(new Ue(t.index.array.slice(i.indexStart,i.indexStart+i.indexCount).map(a=>a-i.vertexStart),1)),r.userData.onShelf=!1}}}var Sb=["geometry","_geometryInfo","_geometryCount","_nextVertexStart","_nextIndexStart"],Ea=class extends Ai{constructor(n,t,r){let o=t.store;super(n,o._maxVertexCount,o._maxIndexCount,r),this.shelf=t,this._geometryInitialized=!0}dispose(){this.shelf=null,this._own.geometry=new Mt,super.dispose()}};for(let e of Sb)Object.defineProperty(Ea.prototype,e,{get(){return this.shelf?this.shelf.store[e]:this._own?.[e]},set(n){this._own||Object.defineProperty(this,"_own",{value:{},writable:!0}),this.shelf||(this._own[e]=n)}});function Gm(e,n,t,r){let o=ot[e.kind],i=r?null:n[e.kind][e.shape],a=t[e.kind][e.shape],s=Rt&&e.seed!=null&&Br.has(e.kind),l=i?Dm(e,i,o).map(([x,E,_,M,T])=>({role:x,geometry:E,matrix:_,color:M,key:T})):[],c=l.find(x=>x.role==="cards"),f=l.find(x=>x.role==="trunk"),u=l.find(x=>x.role==="crown"),d=s&&!!e.buried&&!!i;if(d){u&&Object.assign(u,{worn:!0,geometry:i.core??u.geometry}),c&&i.cardsHeart&&Object.assign(c,{worn:!0,geometry:i.cardsHeart});for(let x of l)x.role==="strands"&&(x.worn=!0);for(let[x,E,_,M,T]of zp(e,a,o).slice(1))l.push({role:x==="far"?T==="crown"?"crown":"cards":x,geometry:E,matrix:_,color:M,key:T,plain:!0})}else s?(u&&i.core&&(u.geometry=i.core),c&&i.cardsHeart&&(c.geometry=i.cardsHeart)):u&&i?.core&&(u.nearOnly=!0);let h=Yt(o,e.shape),g=s?bm(e,o,{color:f?.color??new ye(mt[Mn[o].bark]),key:"bark"},{color:c?.color??ti(e.color,h),key:go(h)},!r&&!!i.limbs&&(c?!!i.cardsClose:!0)):null;i&&l.push(...(g?.near??[]).map(x=>d?{...x,worn:!0}:x));let S=!r&&i.limbs&&i.trunkNear&&f,p=!r&&i.limbs?[{...f,role:"limbs",geometry:i.limbs},...i.cardsClose&&c?[{...c,role:"cardsClose",geometry:i.cardsClose}]:[],...!s&&u&&i.core?[{...u,role:"core",geometry:i.core,nearOnly:!1}]:[],...g?.close??[]]:null;S&&Object.assign(f,{geometry:i.trunkNear,nearOnly:!0});let m=zp(e,s&&!d?{...a,crown:a.crownHeart??a.crown,cards:a.cardsHeart??a.cards}:a,o).map(([x,E,_,M,T])=>({role:x,geometry:E,matrix:_,color:M,key:T}));return a.cards&&!d&&!li(e.kind,e.shape)&&m.push(...g?.far??[]),{near:l,close:p,far:m}}function kc(e){return e.close?[...e.near,...e.close,...e.far]:[...e.near,...e.far]}function Eb(){return km(new Rn({color:16777215,vertexColors:!0}))}function km(e){e.userData.seeThrough="trunk";let n=Qn(DM(e),"trunk");return Pe?cn(n,"bark",{tBark:ko().tBark}):n}var Kp={leaf:"#87b261",pine:"#7dba6f",oak:"#87b261",birch:"#a4c878",poplar:"#7eaa58",bush:"#8fb868",willowleaf:"#9cb86a",willow:"#9cb86a",plane:"#87b261",chestnut:"#87b261",chestnutwhorl:"#87b261",holly:"#87b261",hawthorn:"#87b261",beech:"#87b261",spruce:"#7dba6f",scots:"#7dba6f",cedar:"#7dba6f"};var Mb=new ye(1,1,.95),la={h:0,s:0,l:0};function ti(e,n="leaf",t=new ye){let r=new ye(Kp[n]??Kp.leaf);e.clone().lerp(Mb,.45).multiply(r).getHSL(la);let{s:i,l:a}=la;return e.getHSL(la),t.setHSL(la.h,i,a),t.setRGB(t.r/r.r,t.g/r.g,t.b/r.b)}function dC(){let e=ba(),n=He(684453),t=He(684454),r=He(684455),o=new ye(Pe?10135696:14476752),i=new Jt;return ot.map((a,s)=>e[s].map((l,c)=>{let f=Ic(s,c,[n,t,r],684464),u=yr(a,f),d=Pe?u:u.clone().offsetHSL(0,.1,0),h=yr("bush",f,new ye,dm);s===dt.chestnut&&Rm(He(13258014+c*31+7),h);let g=[{role:"trunk",geometry:l.trunk,matrix:i,color:new ye(mt[Mn[a].bark]),map:null}],S=Rt&&Br.has(s),p=Yt(a,c),m=S?bm({kind:s,shape:c,matrix:i,seed:Fa([s,c,176])},a,{color:g[0].color,key:"bark"},{color:ti(d,p),key:go(p)},!1).near:[];return g.push(...m.filter(x=>x.role==="trunk").map(x=>({role:"trunk",geometry:x.geometry,matrix:x.matrix,color:x.color,map:null}))),l.cards?(a!=="birch"&&g.push({role:"crown",geometry:S&&l.core||l.crown,matrix:i,color:d.clone().multiplyScalar(Cc(a)).multiply(o),map:null}),g.push({role:"cards",geometry:S&&l.cardsHeart||l.cards,matrix:i,color:ti(d,p),map:hc(p)}),g.push(...m.filter(x=>x.role==="cards").map(x=>({role:"cards",geometry:x.geometry,matrix:x.matrix,color:x.color,map:hc(p)}))),l.strands&&g.push({role:"strands",geometry:l.strands,matrix:i,color:d.clone().lerp(new ye(1,1,.9),.4),map:im("willow")}),l.blossom&&s!==dt.hawthorn&&g.push({role:"blossom",geometry:l.blossom,matrix:i,color:h,map:lm()})):l.crown&&g.push({role:"crown",geometry:l.crown,matrix:i,color:d.clone().multiply(o),map:null}),g}))}function bb(e,n,t,r,o){let i=new Map,a=l=>{let c=Mn[l].bark;return i.has(c)||i.set(c,km(new Rn({color:mt[c],vertexColors:!0}))),i.get(c)},s={crown:r.leafMat,...r.cardMats};for(let l=0;l<ot.length;l++){let c=ot[l];for(let f=0;f<t[l].length;f++)for(let u of[!0,!1]){let d=n.filter(S=>S.kind===l&&S.shape===f&&S.flowers!==!1===u);if(!d.length)continue;let h=t[l][f],g=d.map(S=>Dm(S,h,c));g[0].forEach(([S,p,,,m],x)=>{let E=new ks(p,S==="trunk"?a(c):s[m],d.length);E.userData.role=S,E.userData.kind=c,g.forEach((_,M)=>{let[,,T,A]=_[x];E.setMatrixAt(M,T),S!=="trunk"&&E.setColorAt(M,A)}),S==="trunk"&&(E.userData.trunk=!0),S==="blossom"&&(E.userData.blossom=!0),E.castShadow=o&&S!=="blossom",e.add(E)})}}}var zc=new Set;function hC(e){Hc.delete(e);let n=e.userData?.detail;n&&zc.delete(n)}var Tc=(e,n=null)=>({flags:e,front:n,camera:(Bo.camera[ft]??Bo.camera.standard)*(It?.6:1),close:Bo.close}),wc=class{constructor(n,t,r,o=null,i=null){this.group=n,this.front=o,this.own=i,this.shrubs=Uint8Array.from(t,a=>li(a.kind,a.shape)?1:0),this.hasShrubs=this.shrubs.some(a=>a),this.placed=t,this.trees=r,this.centres=new Float32Array(t.length*2),t.forEach((a,s)=>{this.centres[s*2]=a.crown.x,this.centres[s*2+1]=a.crown.z}),this.far=new Uint8Array(t.length),this.close=new Uint8Array(t.length),this.hasClose=r.some(a=>a.close),this.buried=Uint8Array.from(t,a=>a.buried?1:0),this.boughs=new Uint8Array(t.length),this.hasBuried=this.buried.some(a=>a),this.plan=null,this.decided=!1,zc.add(this)}decide(n,t,r=!0,o=n,i=null){let a=this.own&&ub()?this.own:null,s={distance:va()?1/0:lr,never:a},l=new Set(El(this.centres,Ml(n,t),this.far,this.hasShrubs?{...s,shrubs:Tc(this.shrubs,this.front)}:s));if(this.hasClose&&r)for(let c of Hd(this.centres,o,this.close,{distance:Bc(),front:this.front,frontDistance:cb(),max:fb(),always:a,ahead:i?{dir:i}:null}))l.add(c);if(this.hasBuried&&r)for(let c of Gd(this.centres,Ml(n,t),this.buried,this.boughs))l.add(c);return this.show(l)}decideShrubs(n){return this.show(new Set(El(this.centres,[[n]],this.far,{distance:va()?1/0:lr,shrubs:Tc(this.shrubs,this.front),only:"shrubs"})))}show(n){let t=new Set;for(let r of n){let o=this.trees[r],i={far:this.far[r]===1,close:!!o.close&&this.close[r]===1,boughs:this.boughs[r]===1};for(let a of kc(o))a.mesh.setVisibleAt(a.id,Sl(a.role,i,a)),t.add(a.mesh)}for(let r of t)r.userData.shadowVersion=(r.userData.shadowVersion??0)+1;return this.decided=!0,n.size}};function pC(e,n,{cut:t=!1,plan:r=null,stand:o=null}={}){bh(n);let i=0,a=[n.position.x,n.position.z],s=n.quaternion,l=s?[-2*(s.x*s.z+s.w*s.y),-(1-2*(s.x*s.x+s.y*s.y))]:null,c=l&&Math.hypot(l[0],l[1])>.5?l:null;for(let f of zc){let u=f.group;for(;u.parent;)u=u.parent;if(!u.isScene||u!==e)continue;let d=r!==f.plan;f.plan=r;let h=Wd(f.centres,f.far,a[0],a[1],{distance:lr,skip:f.hasShrubs?f.shrubs:null});Xd({cut:t||!f.decided,newPlan:d,tooClose:h})?i+=f.decide(a,r,t||!f.decided||d,o??a,c):f.hasShrubs&&Vd(f.centres,f.far,a[0],a[1],Tc(f.shrubs,f.front),va()?1/0:lr)&&(i+=f.decideShrubs(a))}return i}var Ca={factor:1.5,maxPixels:3840*2160,least:1.1},Vc={full:4,light:2,superAt:1.4};function xC({supersample:e=1,taa:n=!1}={}){return n&&e>=Vc.superAt?Vc.light:Vc.full}function Tb({width:e,height:n,ratio:t=1}={}){let r=Number(e),o=Number(n),i=Number.isFinite(t)&&t>0?t:1;if(!(r>0&&o>0))return 1;let a=r*o*i*i,s=Math.sqrt(Ca.maxPixels/a),l=Math.min(Ca.factor,s);return l>=Ca.least?Math.floor(l*100)/100:1}function SC({width:e,height:n,ratio:t=1,rec:r=null}={}){let o=Tb({width:e,height:n,ratio:t}),i=Number.isFinite(t)&&t>0?t:1,a=Number(e)*i,s=Number(n)*i;if(!(r?.width>0&&r?.height>0)||!(a>0&&s>0))return 1;let l=Math.min(r.width/a,r.height/s),c=Math.min(o,l);return c>=Ca.least?Math.floor(c*100)/100:1}var wb={factor:1,hold:.3};function EC(e,{moving:n=!1,recording:t=!1,dt:r=0}={}){return t?(e.eased=!1,e.left=0):n?(e.eased=!0,e.left=wb.hold):e.eased&&(e.left-=Number.isFinite(r)?r:0,e.left<=0&&(e.eased=!1)),e.eased}function MC(e,n=1,t=1){let r=Number.isFinite(e)&&e>0?e:1,o=Number.isFinite(n)&&n>0?Math.min(n,1):1,i=Number.isFinite(t)&&t>=1?t:1;return Math.round(r*o*i*1e3)/1e3}var Wc={most:2,join:.3,scale:.5,keep:{move:3,turn:.06}};function bC(e,n,t=Wc.keep){return e<t.move&&n<t.turn}function TC(e,{most:n=Wc.most,join:t=Wc.join}={}){let r=[],o=e.map((i,a)=>({...i,i:a})).filter(i=>Number.isFinite(i.level)).sort((i,a)=>(i.near??1/0)-(a.near??1/0));for(let i of o){let a=r.find(s=>Math.abs(s.level-i.level)<=t);a?a.members.push(i.i):r.length<n&&r.push({level:i.level,members:[i.i]})}return r}var ri={near:.45,nearSoft:.3,far:6,reach:160,farSoft:2,amount:.55};function wC(e){if(!(e>0))return null;let n=Math.max(e*ri.far,ri.reach);return{near:[e*ri.near,e*ri.nearSoft],far:[n,n*ri.farSoft]}}var Ab={strength:.08,decay:.95,samples:40,reach:.35,fade:.6,floor:1.2,cap:6};function AC({x:e,y:n,ahead:t}){if(!t||!Number.isFinite(e)||!Number.isFinite(n))return 0;let r=Math.max(Math.abs(e),Math.abs(n))-1;if(r<=0)return 1;let o=Math.min(1,r/Ab.fade);return 1-o*o*(3-2*o)}var Rb={frames:8,blend:.9};function zm(e,n){let t=1,r=0;for(let o=e+1;o>0;o=Math.floor(o/n))t/=n,r+=t*(o%n);return r}function RC(e,{still:n=!1,upscale:t=!1}={}){if(n&&!t)return[0,0];let r=t?Vm.frames:Rb.frames,o=(e%r+r)%r;return[zm(o,2)-.5,zm(o,3)-.5]}var Vm={share:.67,frames:16,sharp:2.2,least:.04,most:.3};function yC(e,n,t=!0){let r=t?Vm.share:1;return[Math.max(1,Math.round(e*r)),Math.max(1,Math.round(n*r))]}var Dr={most:4,life:5,speed:.8,rings:3,gap:.55};function CC(e,n){let t=e.filter(o=>n.time-o.time<Dr.life),r=Math.min(1,Math.max(0,Number(n.size)||0));return[...t,{...n,size:r}].slice(-Dr.most)}function PC(e){let n=Number.isFinite(e)?e:0;return Math.min(1,.3+n/40)}var Pa=6200,ii=[0,-300],yb=.25,Wm=40,NC={high:{clouds:24,puffs:8},standard:{clouds:12,puffs:5}},oi={billow:.28,soft:.62,shrink:.3,round:.55},Xc=new Set;function Cb(e,n,t=1){let r=Gu(t*104729+3),o=[],i=[];for(let a=0;a<e;a++){let l=r()<.6?-Math.PI/2+(r()-.5)*2.2:a/e*Math.PI*2+r()*.3,c=2400+r()*2900,f=a%3===2,u=f?1150+r()*350:560+r()*320,d=f?260+r()*260:380+r()*420;o.push({x:Math.cos(l)*c+ii[0],y:u,z:Math.sin(l)*c+ii[1],rank:(a+r()*.8)/e,width:d});for(let h=0;h<n;h++){let g=n===1?0:(h/(n-1)-.5)*2*(.75+r()*.2),S=1-g*g,p=h%2===0,m=d*(.17+.13*S+r()*.06)*(p?.95:.8),x=p?m*.35:m*(.55+S*.7)*(f?.6:1);i.push({cloud:a,x:g*d*.5,y:x,z:(r()-.5)*d*.35,r:m,shade:Math.min(1,x/(d*.42))})}}return{clouds:o,puffs:i}}var Xm=e=>Math.min(1,1.7*Math.max(0,Number.isFinite(e)?e:0)),Pb=`
  attribute vec3 aCloud;
  attribute vec4 aPuff;
  attribute vec2 aLook;
  uniform vec2 uDrift;
  uniform vec2 uMiddle;
  uniform float uWrap;
  uniform float uShowing;
  uniform float uSize;
  uniform float uReach;
  uniform vec3 uSun;
  varying vec2 vUv;
  varying float vShade;
  varying float vAlpha;
  varying vec2 vSun;
  varying vec2 vSeed;

  void main() {
    // (Each puff's billows its own: from where it sits in its cloud.)
    vSeed = aPuff.xz * 0.031 + aCloud.xz * 0.0007;
    // The cloud's place, drifted and wrapped round the middle of the scene.
    vec2 c = aCloud.xz + uDrift - uMiddle;
    c = mod(c + uWrap, 2.0 * uWrap) - uWrap + uMiddle;
    vec3 centre = vec3(c.x, aCloud.y, c.y);
    vec3 p = centre + aPuff.xyz * uSize;
    vec4 mv = viewMatrix * vec4(p, 1.0);
    mv.xy += position.xy * aPuff.w * 2.0 * uSize;
    gl_Position = projectionMatrix * mv;
    vUv = position.xy;
    // Lit: tops brighter than bases, and the side towards the sun.
    vShade = aLook.x + 0.25 * dot(normalize(aPuff.xyz + vec3(0.0, 1.0, 0.0)), uSun);
    vec3 sunView = (viewMatrix * vec4(uSun, 0.0)).xyz;
    vSun = normalize(sunView.xy + 1e-4);
    // Faded out far away (before the wrap), and in or out with the cover.
    float d = length(centre.xz - cameraPosition.xz);
    float far = 1.0 - smoothstep(0.72 * uWrap * uReach, 0.95 * uWrap * uReach, d);
    float shown = clamp((uShowing - aLook.y) * 10.0, 0.0, 1.0);
    vAlpha = far * shown;
  }
`,Lb=`
  uniform vec3 uTop;
  uniform vec3 uBase;
  uniform float uOpacity;
  varying vec2 vUv;
  varying float vShade;
  varying float vAlpha;
  varying vec2 vSun;
  varying vec2 vSeed;

  // (The ground's noise: look/glsl/ground.js gHash, gNoise.)
  float cHash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }
  float cNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(cHash(i), cHash(i + vec2(1.0, 0.0)), u.x), mix(cHash(i + vec2(0.0, 1.0)), cHash(i + vec2(1.0, 1.0)), u.x), u.y);
  }

  void main() {
    vec2 q = vUv * 2.0;
    float r = length(q);
    if (r > 1.0 || vAlpha <= 0.0) discard;
    // Its edge broken into small billows (CLOUD_LOOK.billow), not a drawn
    // circle: on a phone's picture each puff read as a hard white ball.
    float edge = ${(1-oi.billow).toFixed(2)} + ${oi.billow.toFixed(2)} * (0.65 * cNoise(q * 2.6 + vSeed * 40.0) + 0.35 * cNoise(q * 6.1 + vSeed * 73.0));
    float body = 1.0 - r / edge;
    // Thinning out to its edge over CLOUD_LOOK.soft of the way in; and as
    // it fades (out far off, or in and out with the day's cover) thinner as
    // a whole and shrunk a little from its edge (CLOUD_LOOK.shrink). With
    // hard-rimmed puffs a cloud half faded was a ghost of rings, each puff's
    // outline over the next; shrunk away alone, it broke into separate
    // little balls.
    float gone = (1.0 - vAlpha) * ${oi.shrink.toFixed(2)};
    float a = smoothstep(gone, gone + ${oi.soft.toFixed(2)}, body) * vAlpha * uOpacity;
    if (a <= 0.003) discard;
    // Lit on the side towards the sun and on top, over the cloud's own
    // shading from base to top - each puff's own roundness held back
    // (CLOUD_LOOK.round), so a cloud is lit as one, not as a heap of balls.
    vec3 n = vec3(q, sqrt(max(0.0, 1.0 - r * r)));
    float towards = dot(n, normalize(vec3(vSun * 0.7, 0.6))) * 0.5 + 0.5;
    float lit = clamp(vShade * 0.55 + (n.y * 0.25 + towards * 0.45 - 0.35) * ${oi.round.toFixed(2)} + 0.3, 0.0, 1.0);
    gl_FragColor = vec4(mix(uBase, uTop, lit), a);
    #include <colorspace_fragment>
  }
`;function FC({clouds:e=24,puffs:n=8,sun:t=new J(0,1,0),seed:r=1}={}){let o=new Lt(1,1),i=new qs;i.index=o.index,i.setAttribute("position",o.getAttribute("position"));let a=e*n,s=new Yr(new Float32Array(a*3),3),l=new Yr(new Float32Array(a*4),4),c=new Yr(new Float32Array(a*2),2);for(let d of[s,l,c])d.setUsage(Ns);i.setAttribute("aCloud",s),i.setAttribute("aPuff",l),i.setAttribute("aLook",c),i.instanceCount=a;let f=new an({name:"Clouds",vertexShader:Pb,fragmentShader:Lb,uniforms:{uDrift:{value:new et},uMiddle:{value:new et(...ii)},uWrap:{value:Pa},uShowing:{value:Xm(.35)},uSize:{value:1},uReach:{value:1},uSun:{value:t.clone().normalize()},uTop:{value:new ye(mt.cloud)},uBase:{value:new ye(mt.cloudShade)},uOpacity:{value:.95}},transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1});cn(f,"clouds",{uniforms:f.uniforms});let u=new Pt(i,f);return u.name="clouds",u.frustumCulled=!1,u.userData.clouds={count:e,perCloud:n,sortedAt:-1/0,at:new J(1/0,0,0),sorts:0},Db(u,r),u.onBeforeRender=(d,h,g)=>Ib(u,g),Xc.add(u),u}function Db(e,n=1){let t=e.userData.clouds;t.layout=Cb(t.count,t.perCloud,n),t.seed=n,t.sortedAt=-1/0}function OC(e,n){let t=e.material.uniforms;t.uShowing.value=Xm(n.cover),t.uSize.value=1+.55*Math.max(0,n.cover-.35),t.uOpacity.value=.9+.08*n.cover,t.uBase.value.set(mt.cloudShade).lerp(new ye(mt.cloudSlate),n.grey*.8)}function Ib(e,n){let t=e.userData.clouds,r=performance.now()/1e3,o=n.getWorldPosition(Ub);if(r-t.sortedAt<yb&&o.distanceToSquared(t.at)<Wm*Wm)return;t.sortedAt=r,t.at.copy(o),t.sorts++;let i=e.material.uniforms,a=i.uSize.value,[s,l]=[i.uDrift.value.x,i.uDrift.value.y],c=Pa,f=(E,_)=>((E-_+c)%(2*c)+2*c)%(2*c)-c+_,{clouds:u,puffs:d}=t.layout,h=u.map(E=>[f(E.x+s,ii[0]),E.y,f(E.z+l,ii[1])]),g=d.map((E,_)=>{let M=h[E.cloud],T=M[0]+E.x*a-o.x,A=M[1]+E.y*a-o.y,v=M[2]+E.z*a-o.z;return[T*T+A*A+v*v,_]});g.sort((E,_)=>_[0]-E[0]);let S=e.geometry,p=S.getAttribute("aCloud").array,m=S.getAttribute("aPuff").array,x=S.getAttribute("aLook").array;g.forEach(([,E],_)=>{let M=d[E],T=u[M.cloud];p.set([T.x,T.y,T.z],_*3),m.set([M.x,M.y,M.z,M.r],_*4),x.set([M.shade,T.rank],_*2)});for(let E of["aCloud","aPuff","aLook"])S.getAttribute(E).needsUpdate=!0}var Ub=new J,HC=e=>1/(1+.6*Math.max(0,e-1));function BC(e,[n,t]){for(let r of Xc){if(!r.parent){Xc.delete(r);continue}let o=r.material.uniforms.uDrift.value;o.x=(o.x+n*e)%(2*Pa),o.y=(o.y+t*e)%(2*Pa)}}var $m={base:700,top:1350,steps:32,light:3,reach:9e3,fade:.45,noise:32,cells:4,big:700,small:190};function kC(e){let n=Math.min(1,Math.max(0,Number.isFinite(e)?e:.35));return n<.35?.97-(.97-.625)*(n/.35):Math.max(.25,.8-.5*n)}function zC(e=$m.noise,n=$m.cells,t=7){let r=t,o=()=>(r=r*16807%2147483647)/2147483647,i=u=>{let d=Float32Array.from({length:u*u*u},o);return(g,S,p)=>d[(p%u+u)%u*u*u+(S%u+u)%u*u+(g%u+u)%u]},a=i(n),s=i(n*2),l=u=>u*u*(3-2*u),c=(u,d,h,g,S)=>{let p=h/e*d,m=g/e*d,x=S/e*d,E=Math.floor(p),_=Math.floor(m),M=Math.floor(x),T=l(p-E),A=l(m-_),v=l(x-M),w=(P,D,N)=>P+(D-P)*N,y=P=>w(w(u(E,_,P),u(E+1,_,P),T),w(u(E,_+1,P),u(E+1,_+1,P),T),A);return w(y(M),y(M+1),v)},f=new Uint8Array(e*e*e);for(let u=0;u<e;u++)for(let d=0;d<e;d++)for(let h=0;h<e;h++){let g=.65*c(a,n,h,d,u)+.35*c(s,n*2,h,d,u);f[u*e*e+d*e+h]=Math.round(g*255)}return f}function Km(e,n,t){let r=!1;for(let o=0,i=e.length-1;o<e.length;i=o++){let[a,s]=e[o],[l,c]=e[i];s>t!=c>t&&n<(l-a)*(t-s)/(c-s)+a&&(r=!r)}return r}var qm=2e3;function*XC(e,{cell:n=.25,pad:t=1.5,maxCells:r=160,heightAt:o=null}={},i=qm){let a=1/0,s=1/0,l=-1/0,c=-1/0;for(let[E,_]of e)a=Math.min(a,E),s=Math.min(s,_),l=Math.max(l,E),c=Math.max(c,_);a-=t,s-=t,l+=t,c+=t,n=Math.max(n,(l-a)/(r-1),(c-s)/(r-1));let f=Math.ceil((l-a)/n)+1,u=Math.ceil((c-s)/n)+1,d=new Float32Array(f*u),h=o?new Float32Array(f*u):null,g=e.length,S=Float64Array.from(e,E=>E[0]),p=Float64Array.from(e,E=>E[1]),m=o?Float64Array.from(e,E=>o(E[0],E[1])):null,x=0;for(let E=0;E<u;E++){E&&((x+=f)>=i||Ot())&&(x=0,yield);let _=s+E*n;for(let M=0;M<f;M++){let T=a+M*n,A=1/0,v=!1,w=0,y=0;for(let D=0,N=g-1;D<g;N=D++){let L=S[N],H=p[N],B=S[D]-L,I=p[D]-H,V=B*B+I*I,X=V>0?((T-L)*B+(_-H)*I)/V:0;X=X<0?0:X>1?1:X;let K=L+B*X-T,Q=H+I*X-_,ge=K*K+Q*Q;if(ge<A&&(A=ge),m){let xe=Math.sqrt(V)/((ge+.25)*(ge+.25));w+=xe*(m[N]+(m[D]-m[N])*X),y+=xe}p[D]>_!=H>_&&T<B*(_-p[D])/I+S[D]&&(v=!v)}A=Math.sqrt(A);let P=E*f+M;d[P]=v?A:-A,h&&(h[P]=v&&y>0?Math.max(0,w/y-o(T,_)):0)}}return{x0:a,z0:s,cell:n,nx:f,nz:u,width:(f-1)*n,height:(u-1)*n,dist:d,depth:h}}function Nb(e,n,t=4){let{x0:r,z0:o,cell:i,nx:a,nz:s}=e,l=r+(a-1)*i,c=o+(s-1)*i,f=n.filter(d=>{let h=d.map(S=>S[0]),g=d.map(S=>S[1]);return Math.min(...h)<l+t&&Math.max(...h)>r-t&&Math.min(...g)<c+t&&Math.max(...g)>o-t});if(!f.length)return null;let u=new Float32Array(a*s).fill(1/0);for(let d of f){let h=d.length;for(let g=0;g<s;g++){let S=o+g*i;for(let p=0;p<a;p++){let m=r+p*i,x=1/0,E=!1;for(let T=0,A=h-1;T<h;A=T++){let[v,w]=d[A],y=d[T][0]-v,P=d[T][1]-w,D=y*y+P*P,N=D>0?((m-v)*y+(S-w)*P)/D:0;N=N<0?0:N>1?1:N;let L=v+y*N-m,H=w+P*N-S;x=Math.min(x,L*L+H*H),d[T][1]>S!=w>S&&m<y*(S-d[T][1])/P+d[T][0]&&(E=!E)}let _=E?-Math.sqrt(x):Math.sqrt(x),M=g*a+p;_<u[M]&&(u[M]=_)}}}return u}function*$C(e,{cell:n=.25,pad:t=1.5,maxCells:r=160,heightAt:o=null}={},i=qm){let a=1/0,s=1/0,l=-1/0,c=-1/0;for(let p of e)for(let[m,x]of p)a=Math.min(a,m),s=Math.min(s,x),l=Math.max(l,m),c=Math.max(c,x);a-=t,s-=t,l+=t,c+=t,n=Math.max(n,(l-a)/(r-1),(c-s)/(r-1));let f=Math.ceil((l-a)/n)+1,u=Math.ceil((c-s)/n)+1,d=[];e.forEach((p,m)=>{for(let x=0,E=p.length-1;x<p.length;E=x++){let _=(p[x][0]+p[E][0])/2,M=(p[x][1]+p[E][1])/2;e.some((T,A)=>A!==m&&Km(T,_,M))||d.push([p[E][0],p[E][1],p[x][0],p[x][1],o?o(p[E][0],p[E][1]):0,o?o(p[x][0],p[x][1]):0])}});let h=new Float32Array(f*u),g=o?new Float32Array(f*u):null,S=0;for(let p=0;p<u;p++){p&&((S+=f)>=i||Ot())&&(S=0,yield);let m=s+p*n;for(let x=0;x<f;x++){let E=a+x*n,_=1/0,M=0,T=0;for(let[w,y,P,D,N,L]of d){let H=P-w,B=D-y,I=H*H+B*B,V=I>0?((E-w)*H+(m-y)*B)/I:0;V=V<0?0:V>1?1:V;let X=w+H*V-E,K=y+B*V-m,Q=X*X+K*K;if(Q<_&&(_=Q),g){let ge=Math.sqrt(I)/((Q+.25)*(Q+.25));M+=ge*(N+(L-N)*V),T+=ge}}let A=e.some(w=>Km(w,E,m));_=Math.sqrt(_);let v=p*f+x;h[v]=A?_:-_,g&&(g[v]=A&&T>0?Math.max(0,M/T-o(E,m)):0)}}return{x0:a,z0:s,cell:n,nx:f,nz:u,width:(f-1)*n,height:(u-1)*n,dist:h,depth:g}}function KC(e,n){let t=n?.length?Nb(e,n,0):null;if(!t)return e;let{dist:r}=e;for(let o=0;o<r.length;o++)t[o]<0&&-t[o]>r[o]&&(r[o]=-t[o]);return e}function*YC(e,n){let{x0:t,z0:r,cell:o,nx:i,nz:a}=e,s=new Float32Array(i*a);for(let l=0;l<a;l++){let c=r+l*o;for(let f=0;f<i;f++){let u=t+f*o,d=1/0;for(let h=1;h<n.length;h++){let[g,S]=n[h-1],p=n[h][0]-g,m=n[h][1]-S,x=p*p+m*m,E=x>0?((u-g)*p+(c-S)*m)/x:0;E=E<0?0:E>1?1:E;let _=g+p*E-u,M=S+m*E-c;d=Math.min(d,_*_+M*M)}s[l*i+f]=Math.sqrt(d)}Ot()&&(yield)}return s}function*qC(e,n){let{x0:t,z0:r,cell:o,nx:i,nz:a,dist:s}=e,l=new Float32Array(i*a),c=!1;for(let f=0;f<a;f++){for(let u=0;u<i;u++){let d=f*i+u;l[d]=n(t+u*o,r+f*o),l[d]<0&&s[d]>0&&(c=!0)}Ot()&&(yield)}if(!c)return null;for(let f=0;f<s.length;f++)s[f]=Math.min(s[f],l[f]);return l}var $c=[-2,4],Fb=4,Ym=4;function ZC(e,n=[-2,6],t=2,r=null,o=null,i=null){let{dist:a,depth:s}=e,l=new Uint8Array(a.length*4),c=n[1]-n[0],f=$c[1]-$c[0];for(let u=0;u<a.length;u++)l[u*4]=Math.round(255*Math.max(0,Math.min(1,(a[u]-n[0])/c))),i?l[u*4+1]=Math.round(255*Math.max(0,Math.min(1,(i[u]+Ym)/(2*Ym)))):l[u*4+1]=s?Math.round(255*Math.max(0,Math.min(1,s[u]/t))):0,l[u*4+2]=r?Math.round(255*Math.max(0,Math.min(1,(r[u]-$c[0])/f))):255,l[u*4+3]=o?Math.round(255*Math.max(0,Math.min(1,o[u]/Fb))):255;return l}var Ob=256;function Hb(e=Ob){let n=new Uint8ClampedArray(e*e*4),t=ff(17),r=[];for(;r.length<18;){let i=Math.round((t()-.5)*36),a=Math.round((t()-.5)*36),s=Math.hypot(i,a);s<3||r.push({kx:i,ky:a,phase:t()*6.28,amp:(4+t()*4)/s})}let o=(i,a)=>r.reduce((s,l)=>s+l.amp*Math.sin((l.kx*i+l.ky*a)/e*6.2832+l.phase),0);for(let i=0;i<e;i++)for(let a=0;a<e;a++){let s=o(a+1,i)-o(a-1,i),l=o(a,i+1)-o(a,i-1),c=Math.hypot(s*.4,l*.4,1),f=(i*e+a)*4;n[f]=-s*.4/c*127+128,n[f+1]=-l*.4/c*127+128,n[f+2]=1/c*127+128,n[f+3]=255}return n}var _o=null;function Zm(){if(_o!=null)return _o;let e=Hb();_o=0;for(let n=0;n<e.length;n+=4)_o=Math.max(_o,Math.hypot(e[n]/255*2-1,e[n+1]/255*2-1));return _o}function Bb(e,n,t){let r=n.y-t;if(!(r>0))return null;let o=1/0,i=1/0,a=-1/0,s=-1/0;for(let l=0;l<8;l++){let c=l&1?e.max.x:e.min.x,f=l&2?e.max.y:e.min.y,u=l&4?e.max.z:e.min.z,d=r/(r+Math.max(0,f-t)),h=n.x+(c-n.x)*d,g=n.z+(u-n.z)*d;h<o&&(o=h),h>a&&(a=h),g<i&&(i=g),g>s&&(s=g)}return{x0:o,z0:i,x1:a,z1:s}}var Gb=(e,n)=>e.x0<=n.x1&&n.x0<=e.x1&&e.z0<=n.z1&&n.z0<=e.z1;function nP(e,n,t,r){if(!e||!Number.isFinite(e.min?.x)||!Number.isFinite(e.max?.x))return!0;let o=Bb(e,n,t);return!!o&&r.some(i=>Gb(o,i))}function rP(e,n,t,r){let o=n.y-t;if(!(o>0))return null;let i=(o+Math.max(0,r-t))/o,a=e.x0,s=e.z0,l=e.x1,c=e.z1;for(let f of[e.x0,e.x1])for(let u of[e.z0,e.z1]){let d=n.x+(f-n.x)*i,h=n.z+(u-n.z)*i;a=Math.min(a,d),l=Math.max(l,d),s=Math.min(s,h),c=Math.max(c,h)}return{x0:a,z0:s,x1:l,z1:c}}var kb=64;function oP(e,n,t=kb){let r=Math.floor((e?e.length:n.length/3)/3),o=e?l=>e[l]:l=>l,i=Math.ceil(r/t),a=new Float32Array(i).fill(-1/0),s=new Float32Array(i).fill(1/0);for(let l=0;l<r;l++){let c=Math.floor(l/t);for(let f=0;f<3;f++){let u=n[o(l*3+f)*3+2];u>a[c]&&(a[c]=u),u<s[c]&&(s[c]=u)}}for(let l=1;l<i;l++)a[l]=Math.max(a[l],a[l-1]);for(let l=i-2;l>=0;l--)s[l]=Math.min(s[l],s[l+1]);return{count:r,block:t,top:a,bottom:s}}function iP(e,n,t){let{count:r,block:o,top:i,bottom:a}=e,s=i.length,l=0,c=s;for(;l<c;){let u=l+c>>1;i[u]<n?l=u+1:c=u}let f=l;for(l=0,c=s;l<c;){let u=l+c>>1;a[u]<=t?l=u+1:c=u}return[f*o,Math.min(r,l*o)]}var Ir={coarse:.11,fine:.06,gust:1.3,rain:.5,splash:.55,ringFade:.25,mirror:.06},aP=Object.freeze({near:3,reach:40,calm:.9,wind:6}),sP=Object.freeze({tint:.35,clear:.15,poolFrom:.55,poolTo:.8,scale:2,stretch:.5,speed:.35}),zb=1/Math.sqrt(2*Math.E);function lP({chop:e=1,gust:n=0,rain:t=0,splashes:r=[],now:o=0}={},i=Zm()){let a=(Ir.coarse+Ir.fine)*i*Math.max(0,e)*(1+Ir.gust*Math.max(0,n));t>0&&(a+=Ir.rain);for(let s of r){let l=o-s.time;if(!(s.size>0)||l<0||l>=Dr.life)continue;let c=(1-l/Dr.life)**2*s.size,f=0;for(let u=0;u<Dr.rings&&l-u*Dr.gap>=0;u++)f+=1-u*Ir.ringFade;a+=Ir.splash*zb*c*f}return Ir.mirror*2*Math.sin(Math.atan(a)/2)}export{Le as a,Ui as b,md as c,We as d,tc as e,Zy as f,ln as g,Ht as h,pR as i,eo as j,mR as k,gR as l,yd as m,_R as n,fS as o,vR as p,xR as q,SR as r,ER as s,MR as t,CR as u,PR as v,ft as w,Pe as x,Rt as y,yt as z,It as A,dS as B,LR as C,DR as D,fp as E,mS as F,bl as G,_n as H,AS as I,JR as J,e2 as K,t2 as L,n2 as M,Ll as N,r2 as O,to as P,Tl as Q,FR as R,OR as S,Rl as T,HR as U,BR as V,GR as W,qd as X,On as Y,MS as Z,kR as _,Cl as $,wS as aa,ki as ba,KR as ca,YR as da,ih as ea,LS as fa,Dl as ga,l2 as ha,c2 as ia,fh as ja,US as ka,NS as la,FS as ma,Wi as na,GS as oa,kS as pa,v2 as qa,M2 as ra,X2 as sa,cn as ta,Qn as ua,ko as va,A2 as wa,R2 as xa,C2 as ya,Ih as za,iy as Aa,ay as Ba,Xl as Ca,Uh as Da,oo as Ea,jS as Fa,O2 as Ga,H2 as Ha,Fh as Ia,Oh as Ja,eE as Ka,Hh as La,Bh as Ma,B2 as Na,G2 as Oa,jh as Pa,uy as Qa,Qh as Ra,hy as Sa,tp as Ta,Ut as Ua,jl as Va,fE as Wa,Hy as Xa,By as Ya,uE as Za,Gy as _a,ky as $a,zy as ab,np as bb,qi as cb,Vy as db,Wy as eb,mp as fb,u3 as gb,ic as hb,d3 as ib,h3 as jb,Mp as kb,p3 as lb,ap as mb,sp as nb,mE as ob,SE as pb,He as qb,jp as rb,em as sb,iM as tb,j3 as ub,Pr as vb,Q3 as wb,J3 as xb,eC as yb,BM as zb,tC as Ab,nC as Bb,rC as Cb,oC as Db,iC as Eb,ya as Fb,aC as Gb,db as Hb,sC as Ib,lC as Jb,cC as Kb,fC as Lb,uC as Mb,dC as Nb,hC as Ob,pC as Pb,xC as Qb,Tb as Rb,SC as Sb,wb as Tb,EC as Ub,MC as Vb,Wc as Wb,bC as Xb,TC as Yb,ri as Zb,wC as _b,Ab as $b,AC as ac,Rb as bc,RC as cc,Vm as dc,yC as ec,Dr as fc,CC as gc,PC as hc,NC as ic,oi as jc,FC as kc,Db as lc,OC as mc,HC as nc,BC as oc,Qx as pc,Jx as qc,eS as rc,tS as sc,nS as tc,rS as uc,ml as vc,sR as wc,lR as xc,cR as yc,fR as zc,uR as Ac,dR as Bc,Td as Cc,$m as Dc,kC as Ec,zC as Fc,Km as Gc,XC as Hc,Nb as Ic,$C as Jc,KC as Kc,YC as Lc,qC as Mc,$c as Nc,Fb as Oc,Ym as Pc,ZC as Qc,Ob as Rc,Hb as Sc,nP as Tc,rP as Uc,kb as Vc,oP as Wc,iP as Xc,Ir as Yc,aP as Zc,sP as _c,lP as $c};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
