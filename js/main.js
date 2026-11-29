import{$a as so,A as Xt,Da as Kt,Fa as _,Ga as mt,Ha as P,Ia as Jt,Ja as eo,Ka as Qe,L as Wt,La as Le,Ma as to,Na as oo,Oa as be,Pa as pt,Qa as Et,Ra as gt,Sa as Ke,Ta as Je,U as Ze,Va as G,Wa as re,X as $e,Y as N,Z as ae,Za as no,_ as D,_a as ro,a as Ye,ab as ao,b as Xo,ca as dt,cb as io,da as Ot,e as Ft,eb as co,fb as lo,g as _t,ga as j,h as ne,ha as Ie,ia as ke,ib as uo,ja as jt,jb as fo,ka as ht,kb as ho,lb as Ue,oa as qt,pa as me,qa as Ve,ra as Yt,sa as Zt,ta as $t,u as Dt,va as Qt,w as Nt,wa as F,z as ft}from"./chunk-D43L326U.js";var Se,mo=Ye(()=>{Ue();Se=class t extends F{constructor(){let e=t.SkyShader,o=new Je({name:e.name,uniforms:Ke.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:_t,depthWrite:!1});super(new _(1,1,1),o),this.isSky=!0}};Se.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new D},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( vSunDirection.y );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform float cloudScale;
		uniform float cloudSpeed;
		uniform float cloudCoverage;
		uniform float cloudDensity;
		uniform float cloudElevation;
		uniform float showSunDisc;
		uniform float time;

		// gradient at a lattice corner; sinless hash so every GPU produces the same clouds
		vec2 gradient( vec2 i ) {
			vec3 p = fract( i.xyx * vec3( 0.1031, 0.1030, 0.0973 ) );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.xx + p.yz ) * p.zy ) * 2.0 - 1.0;
		}

		// 2D gradient noise: isotropic lobes like Perlin at value-noise cost
		float noise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 ); // quintic fade
			float a = dot( gradient( i ), f );
			float b = dot( gradient( i + vec2( 1.0, 0.0 ) ), f - vec2( 1.0, 0.0 ) );
			float c = dot( gradient( i + vec2( 0.0, 1.0 ) ), f - vec2( 0.0, 1.0 ) );
			float d = dot( gradient( i + vec2( 1.0, 1.0 ) ), f - vec2( 1.0, 1.0 ) );
			return mix( mix( a, b, u.x ), mix( c, d, u.x ), u.y ) * 1.6; // ~[-1,1]
		}

		// fbm; per-octave drift makes clouds billow instead of scrolling as a rigid stamp
		float fbm( vec2 p, float drift ) {
			float result = 0.0;
			float amplitude = 1.0;
			for ( int i = 0; i < 4; i ++ ) {
				result += amplitude * noise( p );
				amplitude *= 0.5;
				p = p * 2.0 + drift;
			}
			return result;
		}

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, direction.y ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - vSunDirection.y, 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisc = clamp( ( cosTheta - sunAngularDiameterCos ) * 50000.0, 0.0, 1.0 ) * showSunDisc;
			vec3 sundiscColor = ( 760.0 * sundisc ) * min( vSunE * Fex, 80.0 );

			vec3 texColor = ( Lin + L0 ) * 0.04 + sundiscColor + vec3( 0.0, 0.0003, 0.00075 );

			// Clouds
			if ( direction.y > 0.0 && cloudCoverage > 0.0 ) {

				// Project to cloud plane (higher elevation = clouds appear lower/closer)
				float elevation = mix( 1.0, 0.1, cloudElevation );
				vec2 cloudUV = direction.xz / ( direction.y * elevation );
				cloudUV *= cloudScale;
				cloudUV += time * cloudSpeed;

				// Cloud density field
				float evolve = time * cloudSpeed * 300.0;
				float cloudNoise = clamp( fbm( cloudUV * 1000.0, evolve ) * 0.7 + 0.5, 0.0, 1.0 );

				// Large-scale coverage variation: clear gaps next to dense banks
				float region = noise( cloudUV * 300.0 ) * 0.37 + 0.5;
				float cov = clamp( cloudCoverage + ( region - 0.5 ) * 0.6, 0.0, 1.0 );

				// Carve clouds where noise rises above the coverage level
				float threshold = 1.0 - cov;
				float cloudMask = smoothstep( threshold, threshold + 0.3, cloudNoise );

				// Fade clouds near horizon (adjusted by elevation)
				float horizonFade = smoothstep( 0.0, 0.03 + 0.06 * cloudElevation, direction.y );
				cloudMask *= horizonFade;

				// Cloud lighting from the sky's own radiance
				float dayFactor = smoothstep( -0.08, 0.3, vSunDirection.y );
				vec3 sunColor = vSunE * Fex * 0.22 * 0.04; // 0.22 ~ albedo/pi, 0.04 = exposure; the aerial composite adds the eye-leg extinction
				vec3 skyAmbient = Lin * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

				// Beer-powder self-shadow from the sampled density
				float depth = max( 0.0, cloudNoise - threshold );
				float beer = exp( depth * -4.0 );
				float powder = 1.0 - beer * beer; // beer*beer == exp(-8*depth)
				float shade = mix( 0.45, 1.0, clamp( beer * powder * 2.6, 0.0, 1.0 ) ); // 2.6 = 1/0.385, normalizes beer*powder peak to 1

				// Henyey-Greenstein forward lobe ( g = 0.7 ): silver lining on rims toward the sun
				float silver = clamp( 0.51 / pow( 1.49 - cosTheta * 1.4, 1.5 ), 0.0, 3.0 ); // 0.51=1-g^2, 1.49=1+g^2, 1.4=2g
				float edge = cloudMask * ( 1.0 - cloudMask ) * 4.0;

				vec3 cloudColor = skyAmbient + sunColor * shade;
				cloudColor += sunColor * silver * edge * 0.6;
				cloudColor *= max( dayFactor, 0.03 );

				// Cloud opacity via Beer's law: density sets how solid the clouds get
				float alpha = ( 1.0 - exp( depth * cloudDensity * -12.0 ) ) * horizonFade;

				// Occlude the sun disc/glow behind opaque cloud
				texColor -= L0 * 0.04 * alpha;

				// Composite through the atmosphere so distant clouds dissolve into haze
				vec3 cloudAerial = mix( texColor, cloudColor, Fex );
				texColor = mix( texColor, cloudAerial, alpha );

			}

			gl_FragColor = vec4( texColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`}});var Fe,po=Ye(()=>{Ue();Fe=class t extends F{constructor(e,o={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=o.color!==void 0?new ke(o.color):new ke(8355711),r=o.textureWidth||512,i=o.textureHeight||512,c=o.clipBias||0,l=o.shader||t.ReflectorShader,u=o.multisample!==void 0?o.multisample:4,a=new Yt,f=new D,E=new D,x=new D,g=new j,d=new D(0,0,-1),m=new dt,w=new D,v=new D,b=new dt,I=new j,S=new Ot(r,i,{samples:u,type:Wt}),H=new Je({name:l.name!==void 0?l.name:"unspecified",uniforms:Ke.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});H.uniforms.tDiffuse.value=S.texture,H.uniforms.color.value=s,H.uniforms.textureMatrix.value=I,this.material=H,this.onBeforeRender=function(R,L,M){let A=this.getReflectionCamera(M);if(E.setFromMatrixPosition(n.matrixWorld),x.setFromMatrixPosition(M.matrixWorld),g.extractRotation(n.matrixWorld),f.set(0,0,1),f.applyMatrix4(g),w.subVectors(E,x),w.dot(f)>0===!0&&this.forceUpdate===!1)return;w.reflect(f).negate(),w.add(E),g.extractRotation(M.matrixWorld),d.set(0,0,-1),d.applyMatrix4(g),d.add(x),v.subVectors(E,d),v.reflect(f).negate(),v.add(E),A.position.copy(w),A.up.set(0,1,0),A.up.applyMatrix4(g),A.up.reflect(f),A.lookAt(v),A.far=M.far,A.updateMatrixWorld(),A.projectionMatrix.copy(M.projectionMatrix),A.projectionMatrix.elements[8]*=-1,A.projectionMatrix.elements[12]*=-1,I.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),I.multiply(A.projectionMatrix),I.multiply(A.matrixWorldInverse),I.multiply(n.matrixWorld),a.setFromNormalAndCoplanarPoint(f,E),a.applyMatrix4(A.matrixWorldInverse),m.set(a.normal.x,a.normal.y,a.normal.z,a.constant);let V=A.projectionMatrix;A.isOrthographicCamera?(b.x=(Math.sign(m.x)+V.elements[8])/V.elements[0],b.y=(Math.sign(m.y)+V.elements[9])/V.elements[5],b.z=-M.far,b.w=1):(b.x=(Math.sign(m.x)+V.elements[8])/V.elements[0],b.y=(Math.sign(m.y)+V.elements[9])/V.elements[5],b.z=-1,b.w=(1+V.elements[10])/V.elements[14]),m.multiplyScalar(2/m.dot(b)),V.elements[2]=m.x,V.elements[6]=m.y,A.isOrthographicCamera?(V.elements[10]=m.z-c,V.elements[14]=m.w-1):(V.elements[10]=m.z+1-c,V.elements[14]=m.w),n.visible=!1;let de=R.getRenderTarget(),he=R.xr.enabled,se=R.shadowMap.autoUpdate;R.xr.enabled=!1,R.shadowMap.autoUpdate=!1,R.setRenderTarget(S),R.state.buffers.depth.setMask(!0),R.autoClear===!1&&R.clear(),R.render(L,A),R.xr.enabled=he,R.shadowMap.autoUpdate=se,R.setRenderTarget(de);let O=M.viewport;O!==void 0&&R.state.viewport(O),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return S},this.dispose=function(){S.dispose(),n.material.dispose()},this.getReflectionCamera=function(R){let L=this._reflectionCameras.get(R);return L===void 0&&(L=R.clone(),this._reflectionCameras.set(R,L)),L}}};Fe.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`}});function wt(t,e=!1){let o=t[0].index!==null,n=new Set(Object.keys(t[0].attributes)),s=new Set(Object.keys(t[0].morphAttributes)),r={},i={},c=t[0].morphTargetsRelative,l=new Ve;l.morphTargetsRelative=c;let u=0;for(let a=0;a<t.length;++a){let f=t[a],E=0,x=0;if(o!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+a+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in f.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+a+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(f.attributes[g]),E++}if(E!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+a+". Make sure all geometries have the same number of attributes."),null;if(c!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+a+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in f.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+a+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[g].length!==t[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+a+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;i[g]===void 0&&(i[g]=[]),i[g].push(f.morphAttributes[g]),x++}if(x!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+a+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(o)g=f.index.count;else if(f.attributes.position!==void 0)g=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+a+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,g,a),u+=g}}if(o){let a=0,f=[];for(let E=0;E<t.length;++E){let x=t[E].index;for(let g=0;g<x.count;++g)f.push(x.getX(g)+a);a+=t[E].attributes.position.count}l.setIndex(f)}for(let a in r){let f=Eo(r[a]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+a+" attribute."),null;l.setAttribute(a,f)}for(let a in i){let f=i[a][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[a]=[];for(let E=0;E<f;++E){let x=[];for(let d=0;d<i[a].length;++d)x.push(i[a][d][E]);let g=Eo(x);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+a+" morphAttribute."),null;l.morphAttributes[a].push(g)}}}return l}function Eo(t){let e,o,n,s=-1,r=0;for(let u=0;u<t.length;++u){let a=t[u];if(e===void 0&&(e=a.array.constructor),e!==a.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(o===void 0&&(o=a.itemSize),o!==a.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=a.normalized),n!==a.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=a.gpuType),s!==a.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=a.count*o}let i=new e(r),c=new qt(i,o,n),l=0;for(let u=0;u<t.length;++u){let a=t[u];if(a.isInterleavedBufferAttribute){let f=l/o;for(let E=0,x=a.count;E<x;E++)for(let g=0;g<o;g++){let d=a.getComponent(E,g);c.setComponent(E+f,g,d)}}else i.set(a.array,l);l+=a.count*o}return s!==void 0&&(c.gpuType=s),c}var go=Ye(()=>{Ue()});function K(t,e,o,n,s,r){let i=2*Math.PI*s/4,c=Math.max(r-2*s,0),l=Math.PI/4;_e.copy(e),_e[n]=0,_e.normalize();let u=.5*i/(i+c),a=1-_e.angleTo(t)/l;return Math.sign(_e[o])===1?a*u:c/(i+c)+u+u*(1-a)}var _e,W,wo=Ye(()=>{Ue();_e=new D;W=class t extends _{constructor(e=1,o=1,n=1,s=2,r=.1){let i=s*2+1;if(r=Math.min(e/2,o/2,n/2,r),super(1,1,1,i,i,i),this.type="RoundedBoxGeometry",this.parameters={width:e,height:o,depth:n,segments:s,radius:r},i===1)return;let c=this.toNonIndexed();this.index=null,this.attributes.position=c.attributes.position,this.attributes.normal=c.attributes.normal,this.attributes.uv=c.attributes.uv;let l=new D,u=new D,a=new D(e,o,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,E=this.attributes.normal.array,x=this.attributes.uv.array,g=f.length/6,d=new D,m=.5/i;for(let w=0,v=0;w<f.length;w+=3,v+=2)switch(l.fromArray(f,w),u.copy(l),u.x-=Math.sign(u.x)*m,u.y-=Math.sign(u.y)*m,u.z-=Math.sign(u.z)*m,u.normalize(),f[w+0]=a.x*Math.sign(l.x)+u.x*r,f[w+1]=a.y*Math.sign(l.y)+u.y*r,f[w+2]=a.z*Math.sign(l.z)+u.z*r,E[w+0]=u.x,E[w+1]=u.y,E[w+2]=u.z,Math.floor(w/g)){case 0:d.set(1,0,0),x[v+0]=K(d,u,"z","y",r,n),x[v+1]=1-K(d,u,"y","z",r,o);break;case 1:d.set(-1,0,0),x[v+0]=1-K(d,u,"z","y",r,n),x[v+1]=1-K(d,u,"y","z",r,o);break;case 2:d.set(0,1,0),x[v+0]=1-K(d,u,"x","z",r,e),x[v+1]=K(d,u,"z","x",r,n);break;case 3:d.set(0,-1,0),x[v+0]=1-K(d,u,"x","z",r,e),x[v+1]=1-K(d,u,"z","x",r,n);break;case 4:d.set(0,0,1),x[v+0]=1-K(d,u,"x","y",r,e),x[v+1]=1-K(d,u,"y","x",r,o);break;case 5:d.set(0,0,-1),x[v+0]=K(d,u,"x","y",r,e),x[v+1]=1-K(d,u,"y","x",r,o);break}}static fromJSON(e){return new t(e.width,e.height,e.depth,e.segments,e.radius)}}});var Tn=Xo(()=>{Ue();mo();po();go();wo();var ce=new URLSearchParams(location.search),je=ce.has("shot"),Q=matchMedia("(pointer:coarse)").matches||"ontouchstart"in window;je&&document.body.classList.add("shot");function Wo(){try{let t=document.createElement("canvas"),e=t.getContext("webgl2")||t.getContext("webgl"),o=e.getExtension("WEBGL_debug_renderer_info");return String(e.getParameter(o?o.UNMASKED_RENDERER_WEBGL:e.RENDERER))}catch{return""}}var zo=Wo(),Oo=/RTX\s*(3080|3090|40[6-9]0|50[6-9]0)|RX\s*(79|90)\d\d|Apple M\d (Max|Ultra)/i.test(zo),Pt=ce.get("q")||(Oo&&!Q?"ultra":"std"),k=Pt==="ultra";window.__quality={QUAL:Pt,GPU:zo};var X=new fo({antialias:!k,powerPreference:"high-performance",preserveDrawingBuffer:je});X.setPixelRatio(je?1:Math.min(devicePixelRatio,Q?1.5:2));X.setSize(innerWidth,innerHeight);X.toneMapping=ce.get("tm")==="agx"?Nt:Dt;X.toneMappingExposure=+(ce.get("exp")||(k?.82:.72));X.outputColorSpace=Ze;X.shadowMap.enabled=!0;X.shadowMap.type=Ft;document.body.appendChild(X.domElement);var C=new ht,q=new so(Q?70:62,innerWidth/innerHeight,.1,3e3);q.rotation.order="YXZ";var z=(t,e,o)=>new D(t,e,o),nt=new D(-.72,.12,.68).normalize(),ye=new io(16754792,k?1.4:2);ye.position.copy(nt).multiplyScalar(80);ye.castShadow=!0;var yo=k?4096:Q?1024:2048;ye.shadow.mapSize.set(yo,yo);Object.assign(ye.shadow.camera,{left:-32,right:32,top:32,bottom:-32,near:10,far:200});ye.shadow.bias=-3e-4;ye.shadow.normalBias=.02;C.add(ye);var xo=null,et=null;if(!k){et=new Se,et.scale.setScalar(2500);let t=et.material.uniforms;t.turbidity.value=3.5,t.rayleigh.value=3,t.mieCoefficient.value=.006,t.mieDirectionalG.value=.86,t.sunPosition.value.copy(nt),C.add(et);let e=new uo(X),o=new ht,n=new Se;n.scale.setScalar(1e3);for(let r of["turbidity","rayleigh","mieCoefficient","mieDirectionalG"])n.material.uniforms[r].value=t[r].value;n.material.uniforms.sunPosition.value.copy(nt),o.add(n);let s=new F(new mt(900,32).rotateX(-Math.PI/2),new Qt({color:5921360}));s.position.y=-2,o.add(s),C.environment=e.fromScene(o,.02).texture,C.environmentIntensity=.5,xo=new ro(9414360,5917758,.3),C.add(xo),C.fog=new jt(13482406,90,420)}var jo=new no;function He(t,e=1,o=!0){let n=jo.load(t);return n.wrapS=n.wrapT=ft,n.repeat.set(e,e),n.anisotropy=8,o&&(n.colorSpace=Ze),n}function it(t,e,o,n=!0){let s=document.createElement("canvas");s.width=t,s.height=e,o(s.getContext("2d"),t,e);let r=new Kt(s);return r.wrapS=r.wrapT=ft,r.anisotropy=8,n&&(r.colorSpace=Ze),r}var vo=7,T=()=>(vo=vo*16807%2147483647)/2147483647,pe={floor:He("tex/floor_c.jpg"),floorN:He("tex/floor_n.jpg",1,!1),terr:He("tex/terrazzo_c.jpg"),terrN:He("tex/terrazzo_n.jpg",1,!1),wood:He("tex/wood_c.jpg"),paving:He("tex/paving_c.jpg")},Po=it(256,256,(t,e,o)=>{t.fillStyle="#4c6a32",t.fillRect(0,0,e,o);for(let n=0;n<3e3;n++){let s=T();t.fillStyle=`rgba(${60+s*60},${90+s*60},${30+s*20},.5)`,t.fillRect(T()*e,T()*o,1.5,3)}});Po.repeat.set(80,80);function Bo(t){return it(512,512,(e,o,n)=>{e.clearRect(0,0,o,n);let s=t?30:1400;for(let r=0;r<s;r++){let i=T()*6.28,c=Math.sqrt(T())*o*(t?.36:.44),l=o/2+Math.cos(i)*c,u=n/2+Math.sin(i)*c,a=T(),f=t?80+T()*50:20+T()*12,E=f*(t?.45:.42);e.save(),e.translate(l,u),e.rotate(T()*6.28),e.fillStyle=t?`rgb(${40+a*40},${85+a*55},${35+a*20})`:`rgb(${55+a*70},${85+a*70},${28+a*26})`,e.beginPath(),e.moveTo(-f/2,0),e.quadraticCurveTo(0,-E,f/2,0),e.quadraticCurveTo(0,E,-f/2,0),e.fill(),e.strokeStyle="rgba(200,230,170,.35)",e.lineWidth=t?2:.8,e.beginPath(),e.moveTo(-f/2,0),e.lineTo(f/2,0),e.stroke(),e.restore()}})}var qo=Bo(!1),Yo=Bo(!0),Zo=new re({color:15660278,roughness:.03,transparent:!0,opacity:.16,envMapIntensity:1.6,side:ne,depthWrite:!1}),Mo=new re({color:16777215,metalness:0,roughness:0,transmission:1,ior:1.5,thickness:0,side:ne,specularIntensity:1,envMapIntensity:1}),h={steel:new G({color:15856110,metalness:.25,roughness:.32}),white:new G({color:16119025,roughness:.45}),ceiling:new G({color:16184042,roughness:.7}),glass:k?Mo:Zo,rail:k?Mo:new re({color:15266544,roughness:.05,transparent:!0,opacity:.22,side:ne,depthWrite:!1}),floor:new re({map:pe.floor,normalMap:pe.floorN,normalScale:new N(.3,.3),roughness:.18,clearcoat:k?.3:0,clearcoatRoughness:.1}),paving:new G({map:pe.paving,roughness:.8}),grass:new G({map:Po,roughness:1}),terrazzo:new re({map:pe.terr,normalMap:pe.terrN,normalScale:new N(.25,.25),roughness:.15,clearcoat:.6,clearcoatRoughness:.08,flatShading:!0}),wood:new G({map:pe.wood,roughness:.4}),fabric:new re({color:15392714,roughness:.95,sheen:.6,sheenRoughness:.8,sheenColor:16777215}),fabric2:new re({color:14470064,roughness:.95,sheen:.5,sheenRoughness:.8,sheenColor:16777215}),chrome:new G({color:14540253,metalness:1,roughness:.12}),brass:new G({color:13149290,metalness:1,roughness:.25}),dark:new G({color:2763308,roughness:.45,metalness:.5}),legwood:new G({color:7031342,roughness:.5}),door:new G({color:11901562,roughness:.55}),wall:new G({color:15525855,roughness:.8}),pot:new G({color:14736080,roughness:.55}),soil:new G({color:3812386,roughness:1}),trunk:new G({color:4866104,roughness:.95}),lamp:new G({color:16773590,emissive:16760944,emissiveIntensity:k?6:4}),strip:new G({color:16773590,emissive:16760434,emissiveIntensity:k?4:3}),shade:new G({color:16049868,emissive:16758886,emissiveIntensity:k?3:1.2,side:ne}),stone:new G({color:13223098,roughness:.7}),foliage:new G({map:qo,alphaTest:.35,side:ne,roughness:.8}),foliageBig:new G({map:Yo,alphaTest:.5,side:ne,roughness:.6}),facet:new G({color:16249836,roughness:.6,flatShading:!0,side:ne,emissive:5914660,emissiveIntensity:k?.15:.6}),signBand:new G({color:1908515,roughness:.35,metalness:.6})},Ee=new Map,ct=z(0,1,0);function y(t,e,o=0,n=0,s=0,r=0,i=1,c=1,l=1){let u=t.index?t.toNonIndexed():t.clone();for(let a of Object.keys(u.attributes))["position","normal","uv"].includes(a)||u.deleteAttribute(a);u.attributes.normal||u.computeVertexNormals(),u.attributes.uv||u.setAttribute("uv",new me(new Float32Array(u.attributes.position.count*2),2)),u.applyMatrix4(new j().compose(z(o,n,s),new ae().setFromAxisAngle(ct,r),z(i,c,l))),Ee.has(e)||Ee.set(e,[]),Ee.get(e).push(u)}function ve(t,e,o){let n=t.index?t.toNonIndexed():t.clone();for(let s of Object.keys(n.attributes))["position","normal","uv"].includes(s)||n.deleteAttribute(s);n.attributes.uv||n.setAttribute("uv",new me(new Float32Array(n.attributes.position.count*2),2)),n.applyMatrix4(o),Ee.has(e)||Ee.set(e,[]),Ee.get(e).push(n)}function Bt(){let t=[];for(let[e,o]of Ee){let n=new F(wt(o),e),s=e.transparent||e.transmission>0;n.castShadow=!s&&!e.emissiveIntensity,n.receiveShadow=!s,C.add(n),t.push(n)}return Ee.clear(),t}function ge(t){let e=new Ve;return e.setAttribute("position",new me(t,3)),e.computeVertexNormals(),e.setAttribute("uv",new me(new Float32Array(t.length/3*2),2)),e}function Gt(t,e){let o=new F(ge(t),e);return C.add(o),o}var Ct=[],It=[],Be=[];function Z(t,e,o,n,s=-1,r=99){Ct.push({ax:t,az:e,bx:o,bz:n,y0:s,y1:r})}function kt(t,e,o,n,s=-1,r=99){Z(t,e,o,e,s,r),Z(o,e,o,n,s,r),Z(o,n,t,n,s,r),Z(t,n,t,e,s,r)}function fe(t,e,o,n=-1,s=99){It.push({x:t,z:e,r:o,y0:n,y1:s})}function Tt(t,e,o){let n=!1;for(let s=0,r=o.length-1;s<o.length;r=s++){let i=o[s],c=o[r];i.z>e!=c.z>e&&t<(c.x-i.x)*(e-i.z)/(c.z-i.z)+i.x&&(n=!n)}return n}var p=4.8,we=[[-10,9.6],[-4.6,10],[1.4,9.4],[6.5,10],[10,9],[9.5,1.5],[10,-6],[7.5,-10],[.5,-9.6],[-6,-10],[-10,-8.5],[-9.4,.5]].map(([t,e])=>z(t,0,e)),ee=we.length,$o=[1.1,2.1,1,1.4,.9,1.3,.7,1.2,.9,1.3,.8,1.6],Qo=[5.8,4.6,6.1,5,6.4,5.1,6,4.9,5.8,5.2,6.3,4.9],ie=we.map((t,e)=>{let o=we[e],n=we[(e+1)%ee],s=o.clone().add(n).multiplyScalar(.5),r=z(s.x,0,s.z).normalize();return s.addScaledVector(r,$o[e]),s.y=Qo[e],s}),Ko=[9.6,8.5,10,8.3,9.8,8.6,9.1,8.2,9.6,8.5,10.1,8.4],ue=ie.map((t,e)=>{let o=ie[e],n=ie[(e+1)%ee],s=o.clone().add(n).multiplyScalar(.5);return s.multiplyScalar(.9),s.y=Ko[e],s}),rt=[z(-3,18.2,3.4),z(-8.9,13,.6),z(7.2,15.4,4.8),z(5.8,12.4,-6.6),z(-4.6,13.8,-7.3)],To=z(.8,10,-1.8),le=[];for(let t=0;t<ee;t++){let e=(t+1)%ee;le.push({a:we[t],b:we[e],c:ie[t],kind:"glass"}),le.push({a:ie[t],b:ie[e],c:we[e],kind:"glass"}),le.push({a:ie[t],b:ie[e],c:ue[t],kind:"glass"}),le.push({a:ue[t],b:ue[(t+ee-1)%ee],c:ie[t],kind:"glass"})}var Jo=t=>{let e=0,o=1e9;return rt.forEach((n,s)=>{let r=(n.x-t.x)**2+(n.z-t.z)**2;r<o&&(o=r,e=s)}),e},Go=(t,e,o)=>e.clone().sub(t).cross(o.clone().sub(t)).normalize(),Pe=[];for(let t=0;t<ee;t++)Pe.push(Jo(ue[t].clone().add(ue[(t+1)%ee]).multiplyScalar(.5)));for(let t=0;t<ee;t++){let e=ue[t],o=ue[(t+1)%ee],n=rt[Pe[t]],s=Go(e,o,n);s.y<0&&s.negate(),le.push({a:e,b:o,c:n,kind:s.z<-.05||Math.abs(s.x)>.5?"solid":"glass",roof:!0,fan:!0})}for(let t=0;t<ee;t++){let e=(t+1)%ee;Pe[t]!==Pe[e]&&(le.push({a:ue[e],b:rt[Pe[t]],c:To,kind:"solid",roof:!0}),le.push({a:ue[e],b:To,c:rt[Pe[e]],kind:"solid",roof:!0}))}var Rt=[],bt=[],St=[],Ro=new Set;function xe(t,e,o){let n=[t,e].map(s=>s.toArray().map(r=>r.toFixed(2)).join(",")).sort().join("|");Ro.has(n)||(Ro.add(n),St.push([t,e,o]))}var en=z(0,8,0);function bo(t,e,o,n,s){let r=t.clone().addScaledVector(n,s),i=e.clone().addScaledVector(n,s),c=o.clone().addScaledVector(n,s);bt.push(...r.toArray(),...i.toArray(),...c.toArray(),...t.toArray(),...o.toArray(),...e.toArray());for(let[l,u,a,f]of[[t,e,r,i],[e,o,i,c],[o,t,c,r]])bt.push(...l.toArray(),...u.toArray(),...f.toArray(),...l.toArray(),...f.toArray(),...a.toArray())}for(let t of le){let{a:e,b:o,c:n}=t,s=e.clone().add(o).add(n).multiplyScalar(1/3),r=Go(e,o,n);if(r.dot(s.clone().sub(en))<0&&r.negate(),t.kind==="solid"){let u=t.fan?n:s,a=t.fan?1.42:1.08,f=E=>E.clone().sub(u).multiplyScalar(a).add(u).addScaledVector(r,.12);bo(f(e),f(o),f(n),r,.14)}else if(t.roof){let a=n.clone().lerp(e,.45),f=n.clone().lerp(o,.45),E=x=>x.clone().addScaledVector(r,.12);bo(E(n.clone().addScaledVector(n.clone().sub(s).normalize(),.6)),E(n.clone().lerp(e,.45+.05)),E(n.clone().lerp(o,.45+.05)),r,.12),Rt.push(...a.toArray(),...e.toArray(),...o.toArray(),...a.toArray(),...o.toArray(),...f.toArray()),xe(a,f,.06)}else Rt.push(...e.toArray(),...o.toArray(),...n.toArray());xe(e,o,.095),xe(o,n,.095),xe(n,e,.095);let i=Math.max(e.distanceTo(o),o.distanceTo(n),n.distanceTo(e)),c=Math.max(1,Math.round(i/(t.kind==="solid"?4.5:3))),l=(u,a)=>e.clone().addScaledVector(o.clone().sub(e),u/c).addScaledVector(n.clone().sub(e),a/c);for(let u=0;u<=c;u++)for(let a=0;u+a<c;a++)a>0&&xe(l(u,a),l(u+1,a),.035),u>0&&xe(l(u,a),l(u,a+1),.035),u+a+1<c&&xe(l(u+1,a),l(u,a+1),.035)}var tn=Gt(Rt,h.glass);tn.renderOrder=2;var So=Gt(bt,h.white);So.castShadow=So.receiveShadow=!0;{let t=new P(1,1,1,8,1,!0).translate(0,.5,0),e=new j,o=new ae;for(let[r,i,c]of St){let l=i.clone().sub(r),u=l.length();o.setFromUnitVectors(ct,l.normalize()),e.compose(r,o,z(c,u,c)),ve(t,h.steel,e)}let n=new Map;St.forEach(([r,i,c])=>{if(c>.08)for(let l of[r,i])n.set(l.toArray().map(u=>u.toFixed(2)).join(),l)});let s=new to(.13,1);for(let r of n.values())y(s,h.steel,r.x,r.y,r.z);Bt()}function Co(t){let e=[];for(let o of le){let n=[o.a,o.b,o.c],s=[];for(let r=0;r<3;r++){let i=n[r],c=n[(r+1)%3];if((i.y-t)*(c.y-t)<0){let l=(t-i.y)/(c.y-i.y);s.push([i.x+(c.x-i.x)*l,i.z+(c.z-i.z)*l])}}s.length===2&&e.push(s)}return e}function Io(t,e,o,n){for(let[[s,r],[i,c]]of Co(t)){if(n&&r>8&&c>8){let l=Math.min(s,i),u=Math.max(s,i);if(u>n[0]&&l<n[1]){let a=f=>r+(c-r)*(f-s)/(i-s);l<n[0]&&Z(l,a(l),n[0],a(n[0]),e,o),u>n[1]&&Z(n[1],a(n[1]),u,a(u),e,o);continue}}Z(s,r,i,c,e,o)}}var J=[-3.4,0];Io(.9,-.5,3,J);Io(p+1,p-.5,p+3.5);var Ae=(()=>{let t=[];for(let o of Co(p))for(let n of o)t.push(n);t.sort((o,n)=>Math.atan2(o[1],o[0])-Math.atan2(n[1],n[0]));let e=[];for(let o of t){let n=e[e.length-1];(!n||Math.hypot(n[0]-o[0],n[1]-o[1])>.05)&&e.push(o)}return e.map(([o,n])=>z(o*.995,p,n*.995))})(),Ho=t=>new Qe(t.map(e=>new N(e.x,-e.z))),te=[[-4,1],[1,-5],[5.5,-3],[6,1.5],[2.5,5.5],[-2,5.8]].map(([t,e])=>z(t,0,e));function st(t,e){let o=t.attributes.uv;for(let n=0;n<o.count;n++)o.setXY(n,o.getX(n)/e,o.getY(n)/e);return t}{let t=new F(st(new pt(Ho(we)).rotateX(-Math.PI/2),2.4),h.floor);t.position.y=.03,t.receiveShadow=!0,C.add(t),Be.push(t);let e=Ho(Ae);e.holes.push(new eo([...te].reverse().map(r=>new N(r.x,-r.z))));let o=new F(new Le(e,{depth:.35,bevelEnabled:!1}).rotateX(-Math.PI/2),h.ceiling);o.position.y=p-.35,o.castShadow=o.receiveShadow=!0,C.add(o);let n=new F(st(new pt(e).rotateX(-Math.PI/2),2.4),h.floor);n.position.y=p+.005,n.receiveShadow=!0,C.add(n),Be.push(n);let s=[];for(let r=0;r<Ae.length;r++){let i=Ae[r],c=Ae[(r+1)%Ae.length];s.push(i.x,p-.55,i.z,c.x,p-.55,c.z,c.x,p+.1,c.z,i.x,p-.55,i.z,c.x,p+.1,c.z,i.x,p+.1,i.z)}Gt(s,h.white).castShadow=!0;for(let r=0;r<te.length;r++){let i=te[r],c=te[(r+1)%te.length],l=i.distanceTo(c);y(new _(l,.04,.06),h.strip,(i.x+c.x)/2,p-.38,(i.z+c.z)/2,-Math.atan2(c.z-i.z,c.x-i.x))}}var Ht=(()=>{let t=new N(5.6,4.3),e=new N(-1.75,-1.7),o=new N(2.56,.52),n=new Jt(t,o,e);return{curve:n,N:28,W:2.2,len:n.getLength(),E:e}})(),on=(()=>{let t=Ht.curve.getPointAt(1);return z(t.x,p,t.y)})();function yt(t,e,o,n,s,r=1.05){let i=[t,s,e,o,s,n,o,s+r,n,t,s,e,o,s+r,n,t,s+r,e];y(ge(i),h.rail);let c=Math.hypot(o-t,n-e);y(new P(.022,.022,c,8).rotateZ(Math.PI/2),h.chrome,(t+o)/2,s+r,(e+n)/2,-Math.atan2(n-e,o-t)),y(new _(c,.04,.05),h.chrome,(t+o)/2,s+.02,(e+n)/2,-Math.atan2(n-e,o-t))}for(let t=0;t<te.length;t++){let e=te[t],o=te[(t+1)%te.length],n=o.clone().sub(e),s=n.length();n.normalize();let r=on.clone().setY(0).sub(e),i=r.dot(n);if(Math.abs(r.x*n.z-r.z*n.x)<.8&&i>0&&i<s){let l=f=>e.clone().addScaledVector(n,f),u=i-1.25,a=i+1.25;if(u>0){let f=l(u);yt(e.x,e.z,f.x,f.z,p),Z(e.x,e.z,f.x,f.z,p-.3,p+3)}if(a<s){let f=l(a);yt(f.x,f.z,o.x,o.z,p),Z(f.x,f.z,o.x,o.z,p-.3,p+3)}}else yt(e.x,e.z,o.x,o.z,p),Z(e.x,e.z,o.x,o.z,p-.3,p+3)}{let{curve:t,N:e,W:o}=Ht,n=p/e,s=m=>{let w=t.getPointAt(Math.min(1,Math.max(0,m))),v=t.getTangentAt(Math.min(1,Math.max(0,m)));return{p:w,t:v,n:new N(-v.y,v.x)}},r=m=>o/2+.45*Math.pow(Math.max(0,1-m/.22),2),i=[],c=[],l=[];for(let m=1;m<=e;m++){let w=(m-1)/e,v=m===e?1+.9/Ht.len:m/e,b=m*n,I=s(w),S=s(Math.min(v,1)),H=m===e?S.t.clone().multiplyScalar(.9):new N,R=r(w),L=r(Math.min(v,1)),M=[I.p.clone().addScaledVector(I.n,R),I.p.clone().addScaledVector(I.n,-R),S.p.clone().add(H).addScaledVector(S.n,-L),S.p.clone().add(H).addScaledVector(S.n,L)],A=new Qe(M.map(he=>new N(he.x,-he.y))),Y=m===e?.05:.06,V=new Le(A,{depth:Y,bevelEnabled:!1}).rotateX(-Math.PI/2);V.translate(0,b-Y-(m===e?.002:0),0),i.push(V.toNonIndexed());let de=[M[0].x,b-n,M[0].y,M[1].x,b-n,M[1].y,M[1].x,b,M[1].y,M[0].x,b-n,M[0].y,M[1].x,b,M[1].y,M[0].x,b,M[0].y];i.push(ge(de)),m<e&&(Z(M[0].x,M[0].y,M[3].x,M[3].y,b-2,b+1),Z(M[1].x,M[1].y,M[2].x,M[2].y,b-2,b+1))}let u=new F(wt(i),h.white);u.castShadow=u.receiveShadow=!0,C.add(u),Be.push(u);let a=80,f=[],E=[],x=(m,w,v,b,I)=>I.push(...m,...w,...v,...m,...v,...b);for(let m=0;m<a;m++){let w=m/a,v=(m+1)/a,b=s(w),I=s(v),S=w*p,H=v*p;for(let de of[1,-1]){let he=r(w)+.05,se=r(v)+.05,O=b.p.clone().addScaledVector(b.n,de*he),oe=I.p.clone().addScaledVector(I.n,de*se);x([O.x,S-.42,O.y],[oe.x,H-.42,oe.y],[oe.x,H+.1,oe.y],[O.x,S+.1,O.y],f),x([O.x,S+.1,O.y],[oe.x,H+.1,oe.y],[oe.x,H+1.05,oe.y],[O.x,S+1.05,O.y],E);let Ut=new D(oe.x-O.x,H-S,oe.y-O.y),No=Ut.length();ve(new P(.022,.022,1,8).translate(0,.5,0),h.chrome,new j().compose(z(O.x,S+1.05,O.y),new ae().setFromUnitVectors(ct,Ut.normalize()),z(1,No,1)))}let R=r(w)+.05,L=r(v)+.05,M=b.p.clone().addScaledVector(b.n,R),A=b.p.clone().addScaledVector(b.n,-R),Y=I.p.clone().addScaledVector(I.n,L),V=I.p.clone().addScaledVector(I.n,-L);x([M.x,S-.42,M.y],[A.x,S-.42,A.y],[V.x,H-.42,V.y],[Y.x,H-.42,Y.y],f)}let g=new F(ge(f),new G({color:16119025,roughness:.4,side:ne}));g.castShadow=g.receiveShadow=!0,C.add(g);let d=new F(ge(E),h.rail);d.renderOrder=3,C.add(d)}function ko(t,e,o,n,s,r,i){y(new _(e-t,r,n-o),h.wall,(t+e)/2,s+r/2,(o+n)/2),kt(t,o,e,n,s-.5,s+3);let c=[t,...i,e];for(let l=0;l<c.length-1;l++){let u=(c[l]+c[l+1])/2;y(new _(.95,2.2,.06),h.door,u,s+1.1,n+.03),y(new _(.03,.3,.03),h.brass,u+.35,s+1.05,n+.08),l>0&&y(new _(.05,r,.05),h.dark,c[l],s+r/2,n+.02)}y(new _(e-t+.1,.08,n-o+.1),h.white,(t+e)/2,s+r,(o+n)/2)}ko(-.5,8.6,-9.2,-5.3,0,3.4,[2.6,5.6]);ko(.4,7.6,-9.2,-5.7,p,3,[3,5.2]);for(let[t,e]of[[-3.5,-2.6],[-3,7.4],[4,7.6],[6.9,-4.4],[8,2.6],[-6.9,-6.4],[-1.4,-4.9]])y(new P(.11,.11,9.4,20),h.chrome,t,4.7,e),fe(t,e,.18);{let t=[],o={},n=(r,i)=>{let c=r+","+i;return c in o||(o[c]=p-.4-T()*.45),o[c]};for(let r=-5;r<5;r++)for(let i=-5;i<5;i++){let c=r*2.5,l=i*2.5,u=c+2.5,a=l+2.5,f=[[c,l,n(r,i)],[u,l,n(r+1,i)],[u,a,n(r+1,i+1)],[c,a,n(r,i+1)]];for(let E of(r+i)%2?[[0,1,2],[0,2,3]]:[[0,1,3],[1,2,3]]){let x=E.reduce((d,m)=>d+f[m][0],0)/3,g=E.reduce((d,m)=>d+f[m][1],0)/3;if(!(Tt(x,g,te)||!Tt(x,g,Ae)))for(let d of E)t.push(f[d][0],f[d][2],f[d][1])}}let s=new F(ge(t),h.facet);s.receiveShadow=!0,C.add(s)}for(let t=-8;t<=8;t+=3.2)for(let e=-8;e<=8;e+=3.2)Tt(t,e,te)||y(new P(.1,.1,.03,16),h.lamp,t,p-.87,e);var U=8.9;{let n=[[-9.3,J[0]],[J[1],9.3]];for(let[c,l]of n)y(ge([c,0,U,l,0,U,l,4.45,U,c,0,U,l,4.45,U,c,4.45,U]),h.glass),Z(c,U,l,U,-.5,3);y(ge([J[0],2.7,U,J[1],2.7,U,J[1],4.45,U,J[0],2.7,U,J[1],4.45,U,J[0],4.45,U]),h.glass);for(let c=-9.3;c<=9.3+.01;c+=(9.3- -9.3)/12)y(new _(.05,4.45,.12),h.steel,c,4.45/2,U);y(new _(9.3- -9.3,.08,.14),h.steel,0,2.7,U),y(new _(9.3- -9.3,.1,.14),h.steel,0,.05,U);for(let c of J)y(new _(.08,2.7,.14),h.steel,c,1.35,U);y(new _(1.45,2.6,.02),h.glass,J[0]+.1,1.32,U+.72,Math.PI/2-.3),y(new _(1.45,2.6,.02),h.glass,J[1]-.1,1.32,U+.72,-Math.PI/2+.3);let s=it(1024,192,(c,l,u)=>{c.clearRect(0,0,l,u),c.fillStyle="#fff6e6",c.shadowColor="#ffcf8a",c.shadowBlur=16,c.font='500 112px "Helvetica Neue",Arial,sans-serif',c.textAlign="center",c.textBaseline="middle","letterSpacing"in c&&(c.letterSpacing="18px"),c.fillText("FLOW CAFE",l/2,u/2+4)});s.wrapS=s.wrapT=Xt;let r=new F(new _(5.4,.95,.06),h.signBand);r.position.set(-1.7,3.45,U+.1),C.add(r);let i=new F(new be(5,.94),new G({map:s,transparent:!0,alphaTest:.05,emissive:16777215,emissiveMap:s,emissiveIntensity:k?4:1.6,color:16777215}));i.position.set(-1.7,3.45,U+.135),C.add(i)}{let t=[[-8.6,-1.1],[-6.2,-.5],[-4.5,6],[-5.5,6.7],[-7,1],[-8.7,.25]],e=t.reduce((a,f)=>a+f[0],0)/t.length,o=t.reduce((a,f)=>a+f[1],0)/t.length,n=[],s=[];for(let a=0;a<t.length;a++){let[f,E]=t[a],[x,g]=t[(a+1)%t.length],d=Math.hypot(x-f,g-E),m=Math.max(2,Math.round(d/.42)),w=(g-E)/d,v=-(x-f)/d,b=((f+x)/2-e)*w+((E+g)/2-o)*v>0?1:-1,I=(S,H)=>{let R=S/m,L=f+(x-f)*R,M=E+(g-E)*R,A=[.03,.55,1.03][H],Y=H===1&&S%2===1?.11*b:H===1?.03*b:0;return[L+w*Y,A,M+v*Y,R*d,A]};for(let S=0;S<m;S++)for(let H=0;H<2;H++){let R=I(S,H),L=I(S+1,H),M=I(S,H+1),A=I(S+1,H+1),Y=(V,de,he)=>{for(let se of[V,de,he])n.push(se[0],se[1],se[2]),s.push(se[3],se[4])};(S+H)%2?(Y(R,L,A),Y(R,A,M)):(Y(R,L,M),Y(L,A,M))}}let r=new Ve;r.setAttribute("position",new me(n,3)),r.setAttribute("uv",new me(s,2)),r.computeVertexNormals();let i=pe.terr.clone();i.repeat.set(2.2,2.2);let c=new F(r,new re({map:i,normalMap:pe.terrN,normalScale:new N(.2,.2),roughness:.18,clearcoat:.6,clearcoatRoughness:.08,flatShading:!0,side:ne}));c.castShadow=c.receiveShadow=!0,C.add(c);let l=new Qe(t.map(([a,f])=>new N(a,-f))),u=st(new Le(l,{depth:.06,bevelEnabled:!0,bevelSize:.07,bevelThickness:.02,bevelSegments:2}).rotateX(-Math.PI/2),1.2);y(u,h.terrazzo,0,1.03,0);{let a=new Le(l,{depth:.03,bevelEnabled:!0,bevelSize:.03,bevelThickness:0,bevelSegments:1}).rotateX(-Math.PI/2);y(a,h.strip,0,0,0)}for(let a=0;a<t.length;a++){let[f,E]=t[a],[x,g]=t[(a+1)%t.length];Z(f,E,x,g,-.5,2.5)}for(let[a,f,E]of[[-7.4,-.55,-.25],[-6.6,-.35,-.25]]){y(new W(.75,.42,.5,2,.04),h.chrome,a,1.32,f,E),y(new _(.7,.05,.45),h.dark,a,1.56,f,E);for(let x of[-.2,.2])y(new P(.035,.035,.1,12),h.dark,a+x,1.17,f+.28),y(new P(.04,.032,.08,12),h.white,a+x,1.13,f+.38)}y(new P(.12,.1,.42,16),h.dark,-6,1.3,1.8),y(new P(.1,.06,.2,16),h.rail,-6,1.62,1.8);for(let a=0;a<6;a++)y(new P(.045,.035,.1,12),h.white,-5.7+a*.12,1.14,3+a*.4);y(new W(.7,.95,6.5,2,.03),h.terrazzo,-9.15,.5,2),kt(-9.5,-1.3,-8.8,5.3);for(let a of[1.6,2.1])y(new _(.35,.04,4.2),h.wood,-9.25,a,2);for(let a=0;a<14;a++)y(new P(.04,.04,.22+a%3*.05,10),a%2?h.rail:h.dark,-9.25,1.73+a%2*.5,.3+a*.26);for(let a=0;a<5;a++){let f=-7.4+a*.6,E=0+a*1.45;y(new P(.004,.004,2,4),h.dark,f,3.4,E),y(new Et(.16,24,16),h.lamp,f,2.3,E)}}var nn=new P(.016,.011,.44,8);function Vt(t,e,o,n,s,r=h.legwood,i=.44){for(let c=0;c<4;c++){let l=s+Math.PI/4+c*Math.PI/2,u=new j().compose(z(t+Math.cos(l)*n,o+i/2,e+Math.sin(l)*n),new ae().setFromEuler(new Ie(Math.sin(l)*.12,0,-Math.cos(l)*.12)),z(1,i/.44,1));ve(nn,r,u)}}function Te(t,e,o=.42,n=0){y(new P(o,o,.035,40),h.wood,t,n+.75,e),y(new gt(o,.018,8,40).rotateX(Math.PI/2),h.wood,t,n+.75,e),y(new P(.035,.035,.72,12),h.dark,t,n+.37,e),y(new P(.24,.26,.025,28),h.dark,t,n+.015,e),fe(t,e,o*.6,n-.5,n+2)}var rn=new P(.31,.29,.34,28,1,!0,0,Math.PI*1.3),sn=new P(.26,.25,.34,28,1,!0,0,Math.PI*1.3),an=new gt(.285,.027,8,28,Math.PI*1.3).rotateX(Math.PI/2),cn=new P(.29,.28,.12,28),ln=new Et(.27,24,10,0,Math.PI*2,0,Math.PI/2).scale(1,.18,1);function Xe(t,e,o,n=0){let s=o+Math.PI*.35,r=new j().compose(z(t,n,e),new ae().setFromAxisAngle(ct,s),z(1,1,1)),i=(c,l)=>ve(c,h.fabric,new j().multiplyMatrices(r,new j().makeTranslation(0,l,0)));i(cn,.5),i(ln,.56),i(rn,.73),i(sn,.73),i(an,.9),Vt(t,e,n,.19,o),fe(t,e,.27,n-.5,n+2)}function Re(t,e,o=4,n=0,s=0){Te(t,e,.42,n);for(let r=0;r<o;r++){let i=s+r*Math.PI*2/o,c=t+Math.cos(i)*.74,l=e+Math.sin(i)*.74;Xe(c,l,Math.atan2(t-c,e-l),n)}}function Me(t,e,o,n=0,s=h.fabric){let r=(i,c,l,u)=>{i.translate(c,l,u),y(i,s,t,n,e,o)};r(new W(.86,.2,.82,3,.07),0,.32,0),r(new W(.74,.14,.66,3,.06),0,.47,.04),r(new W(.86,.5,.18,3,.08),0,.62,-.33),r(new W(.15,.3,.8,3,.07),.36,.5,0),r(new W(.15,.3,.8,3,.07),-.36,.5,0),Vt(t,e,n,.42,o,h.legwood,.22),fe(t,e,.45,n-.5,n+2)}function Vo(t,e,o,n=0,s=2){let r=(l,u,a,f)=>{l.translate(u,a,f),y(l,h.fabric2,t,n,e,o)};r(new W(s,.22,.88,3,.07),0,.3,0);for(let l of[-s/4,s/4])r(new W(s/2-.12,.14,.7,3,.06),l,.47,.05);r(new W(s,.48,.2,3,.08),0,.62,-.34),r(new W(.17,.3,.86,3,.07),s/2-.08,.52,0),r(new W(.17,.3,.86,3,.07),-s/2+.08,.52,0),Vt(t,e,n,Math.min(s/2,.6),o,h.legwood,.2);let i=Math.cos(o),c=Math.sin(o);for(let l of[-s/3,0,s/3])fe(t+i*l,e-c*l,.42,n-.5,n+2)}function qe(t,e,o=0){y(new P(.14,.16,.025,20),h.brass,t,o+.015,e),y(new P(.01,.01,1.5,8),h.brass,t,o+.77,e),y(new P(.17,.22,.28,28,1,!0),h.shade,t,o+1.6,e),fe(t,e,.18,o-.5,o+2)}var un=new oo([new N(0,0),new N(.15,0),new N(.2,.05),new N(.24,.42),new N(.22,.44),new N(0,.42)],28),Lo=new be(1,1);function lt(t,e,o=0,n=1){y(un,h.pot,t,o,e,0,n,n,n),y(new P(.21*n,.21*n,.02,20),h.soil,t,o+.41*n,e);let s=(1+T()*.6)*n;for(let i=0;i<3;i++){let c=T()*6.28,l=new j().compose(z(t+Math.cos(c)*.05,o+.4*n+s*.45,e+Math.sin(c)*.05),new ae().setFromEuler(new Ie(Math.sin(c)*.15,0,Math.cos(c)*.15)),z(1,s*.9,1));ve(new P(.012,.018,1,6),h.trunk,l)}let r=Q&&!k?8:18;for(let i=0;i<r;i++){let c=T()*6.28,l=T()*.32*n,u=o+.4*n+s*(.35+T()*.65),a=(.45+T()*.3)*n,f=new j().compose(z(t+Math.cos(c)*l,u,e+Math.sin(c)*l),new ae().setFromEuler(new Ie((T()-.5)*2.2,T()*6.28,(T()-.5)*1.2)),z(a,a,a));ve(Lo,h.foliageBig,f)}fe(t,e,.26*n,o-.5,o+2)}for(let[t,e]of[[-7.2,-7.2],[-4.3,-7.4],[-7.4,-4.2],[-4.6,-4.6]])Re(t,e,3,0,T()*3);for(let t of[-2.6,-.6,1.4])Te(8.2,t,.38),Xe(7.45,t,Math.PI/2),Xe(8.95,t,-Math.PI/2);for(let[t,e]of[[1,7.4],[3.4,6.6],[6.4,7.6],[-7,7.9]])Re(t,e,3,0,.5);Re(-3,.9,2,0,1.2);Re(3.4,-4.1,2,0,0);Re(-3.4,-6,3,0,.4);for(let[t,e]of[[-9,-8.8],[9,-4.2],[9,5.6],[8.6,8.3],[-4.6,8.3],[-9.2,6.4],[-9,-5.8],[-2.2,-9],[6.9,4.6],[-8.6,8.4]])lt(t,e,0,1.2);for(let[t,e]of[[-7.4,-7.6],[-4.4,-7.8],[-1.8,-7.8]])Re(t,e,2,p,0);for(let t of[-3,-.6,1.8,4.2])Te(8.3,t,.38,p),Xe(7.55,t,Math.PI/2,p),Xe(9.05,t,-Math.PI/2,p);for(let[t,e]of[[-8,-3.6],[-7.8,-.4],[-7.6,3]])Te(t,e,.36,p),Me(t-.1,e-.9,.2,p),Me(t+.05,e+.9,Math.PI-.2,p),qe(t-1.1,e+.3,p);Vo(-.6,8.6,Math.PI,p,2.2);Te(-.6,7.6,.4,p);Me(-2.6,7.4,Math.PI-1.2,p);Me(1.4,7.4,Math.PI+1.2,p);qe(1.2,9,p);qe(-2.6,8.9,p);Re(4.7,5,2,p,.8);Te(-6,7,.36,p);Me(-6.9,6.6,1.9,p);Me(-5.1,6.4,-1.9,p);lt(-3.6,5.2,p,1);lt(6.6,1.6,p,1);qe(-8.4,7.6,p);Vo(4.4,8.6,Math.PI,p,2);Te(4.4,7.6,.38,p);Me(6.2,7,Math.PI+1,p);qe(6.4,8.8,p);for(let[t,e]of[[-9,-9],[9,-5],[9.2,6.2],[8.6,9],[-9.2,5.6],[-9,8.8],[-5,9.4],[2.6,9.4],[-1.2,-9.3],[-9.3,-5.6]])lt(t,e,p,1.1);Bt();var fn=Q&&!k?[[-6,2.8,2],[3,2.8,6],[-3,p+2.4,6],[-6,p+2.4,-2]]:[[-6.5,2.9,2.5],[-5,2.9,-6],[2.5,2.9,6.5],[7.5,2.9,-1],[1,2.9,-2.5],[-6,p+2.6,-1],[2,p+2.6,7.5],[7.5,p+2.6,0],[-3,p+2.6,-7]],Uo=[];for(let[t,e,o]of fn){let n=new ao(16765857,Q&&!k?50:34,15,1.3);n.position.set(t,e,o),C.add(n),Uo.push(n)}var ze=null,De=null;{let t=new F(new mt(600,48).rotateX(-Math.PI/2),h.grass);t.position.y=-.02,t.receiveShadow=!0,C.add(t),Be.push(t);let e=new be(64,56).rotateX(-Math.PI/2);st(e,1/(64/8));let o=e.attributes.uv;for(let d=0;d<o.count;d++)o.setY(d,o.getY(d)*56/64);let n=new F(e,h.paving);n.position.set(2,0,4),n.receiveShadow=!0,C.add(n),Be.push(n);let s=.6,r=30,i=12.4,c=21,l=r-s,u=c-i;ze=new Fe(new be(l,u),{textureWidth:Q?512:k?2048:1024,textureHeight:Q?512:k?2048:1024,color:7307142,clipBias:.003}),ze.rotation.x=-Math.PI/2,ze.position.set((s+r)/2,.06,(i+c)/2),C.add(ze),De=new F(new be(l,u).rotateX(-Math.PI/2),new re({color:791576,roughness:0,metalness:0,ior:1.33,specularIntensity:1})),De.position.copy(ze.position),De.visible=!1,C.add(De);let a=(d,m,w,v)=>y(new W(w,.24,v,2,.03),h.stone,d,.1,m);a((s+r)/2,i-.15,l+.6,.3),a((s+r)/2,c+.15,l+.6,.3),a(s-.15,(i+c)/2,.3,u),a(r+.15,(i+c)/2,.3,u),kt(s-.3,i-.3,r+.3,c+.3,-1,1);let f=(d,m)=>{y(new P(.07,.09,.75,16),h.dark,d,.375,m),y(new P(.075,.075,.07,16),h.lamp,d,.69,m),fe(d,m,.12)};for(let d=2;d<=26;d+=4)f(d,i-.7);for(let d=13;d<=33;d+=4)f(-6.5,d),f(-.3,d+1);for(let d=-26;d<=-12;d+=4)f(d,13);let E=(d,m,w)=>{let v=3.6*w;y(new P(.1*w,.2*w,v,10),h.trunk,d,v/2,m);for(let S=0;S<6;S++){let H=T()*6.28,R=new P(.025*w,.06*w,1.9*w,6).rotateZ(.75).translate(.6*w,.5*w,0);y(R,h.trunk,d,v*(.7+T()*.25),m,H)}let b=2.5*w,I=Q&&!k?28:64;for(let S=0;S<I;S++){let H=T()*6.28,R=Math.acos(2*T()-1),L=b*(.3+.7*Math.cbrt(T())),M=(1.3+T()*1)*w,A=new j().compose(z(d+Math.sin(R)*Math.cos(H)*L,v+1.2*w+Math.cos(R)*L*.72,m+Math.sin(R)*Math.sin(H)*L),new ae().setFromEuler(new Ie((T()-.5)*2.4,T()*6.28,(T()-.5)*1.2)),z(M,M,M));ve(Lo,h.foliage,A)}fe(d,m,.3*w)},x=[[-17,6,1.4],[-19,-4,1.6],[-16,-14,1.5],[-6,-19,1.7],[6,-18,1.6],[16,-15,1.5],[22,-10,1.7],[21,11,1.4],[-24,12,1.3],[24,24,1.2],[-13,-22,1.3],[12,-24,1.4],[-28,-8,1.6],[28,-10,1.5],[-22,22,1.2],[32,6,1.4],[-30,4,1.5],[0,-26,1.6],[-34,18,1.3],[35,18,1.2],[-13,16,1.1]];for(let[d,m,w]of x)E(d,m,w);let g=Q&&!k?24:44;for(let d=0;d<g;d++){let m=T()*6.28,w=45+T()*60;E(Math.cos(m)*w,Math.sin(m)*w,1.5+T())}for(let[d,m,w]of[[-14,10,5],[-14,-2,5],[14,-2,5]])y(new W(w,.6,1,2,.15),new G({color:4745274,roughness:.9}),d,.3,m);Bt()}if(!k){let t=it(256,128,(e,o,n)=>{e.clearRect(0,0,o,n);for(let s=0;s<28;s++){let r=o*(.15+T()*.7),i=n*(.45+(T()-.5)*.4),c=18+T()*30,l=e.createRadialGradient(r,i,0,r,i,c);l.addColorStop(0,"rgba(255,255,255,.55)"),l.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=l,e.fillRect(0,0,o,n)}});for(let e=0;e<16;e++){let o=T()*6.28,n=700+T()*400,s=new $t(new Zt({map:t,color:new ke().setHSL(.07+T()*.04,.55,.82+T()*.1),transparent:!0,depthWrite:!1,fog:!1,opacity:.85}));s.position.set(Math.cos(o)*n,120+T()*220,Math.sin(o)*n);let r=380+T()*380;s.scale.set(r,r*.4,1),C.add(s)}}var B={x:-4,y:0,z:26,yaw:0,pitch:0,vy:0},dn=1.62,tt=.3,hn={ext:[-4,0,26,-.08,.05],f1:[-1.7,0,8,.25,0],f2:[-6.2,p,-1.6,-1.3,-.05]};function ut(t){let e=hn[t];Object.assign(B,{x:e[0],y:e[1],z:e[2],yaw:e[3],pitch:e[4],vy:0})}ut("ext");document.querySelectorAll("#btns button[data-go]").forEach(t=>t.addEventListener("click",e=>{e.stopPropagation(),ut(t.dataset.go)}));var ot=document.getElementById("qbtn");ot&&(ot.textContent=k?"\u6A19\u6E96":"Ultra",ot.title=k?"\u5207\u56DE\u6A19\u6E96\u6A21\u5F0F\uFF08\u624B\u6A5F/\u4E00\u822C\u986F\u5361\uFF09":"Ultra \u8DEF\u5F91\u8FFD\u8E64\uFF08RTX 5090 \u7B49\u7D1A\uFF09",ot.addEventListener("click",t=>{t.stopPropagation();let e=new URL(location.href);e.searchParams.set("q",k?"std":"ultra"),location.href=e.toString()}));var $={};addEventListener("keydown",t=>{$[t.code]=!0});addEventListener("keyup",t=>{$[t.code]=!1});var mn=document.getElementById("start");document.getElementById("go").addEventListener("click",t=>{t.stopPropagation(),mn.style.display="none",Q?document.getElementById("joy").style.display="block":X.domElement.requestPointerLock?.()});X.domElement.addEventListener("click",()=>{!Q&&document.pointerLockElement!==X.domElement&&X.domElement.requestPointerLock?.()});addEventListener("mousemove",t=>{document.pointerLockElement===X.domElement&&(B.yaw-=t.movementX*.0022,B.pitch=$e.clamp(B.pitch-t.movementY*.0022,-1.4,1.4))});var Ne=document.getElementById("joy"),Lt=document.getElementById("knob"),Ge=null,Ce=null,We=0,Oe=0,At=0,zt=0;addEventListener("touchstart",t=>{for(let e of t.changedTouches)if(!(e.target.closest&&(e.target.closest("#btns")||e.target.closest("#start"))))if(e.clientX<innerWidth*.45&&Ge===null){Ge=e.identifier;let o=Ne.getBoundingClientRect();Ne.dataset.cx=o.left+o.width/2,Ne.dataset.cy=o.top+o.height/2,Fo(e)}else Ce===null&&(Ce=e.identifier,At=e.clientX,zt=e.clientY)},{passive:!0});function Fo(t){let e=t.clientX-Ne.dataset.cx,o=t.clientY-Ne.dataset.cy,n=Math.hypot(e,o),s=50;n>s&&(e*=s/n,o*=s/n),We=e/s,Oe=o/s,Lt.style.transform=`translate(${e}px,${o}px)`}addEventListener("touchmove",t=>{for(let e of t.changedTouches)e.identifier===Ge&&Fo(e),e.identifier===Ce&&(B.yaw-=(e.clientX-At)*.005,B.pitch=$e.clamp(B.pitch-(e.clientY-zt)*.005,-1.3,1.3),At=e.clientX,zt=e.clientY)},{passive:!0});addEventListener("touchend",t=>{for(let e of t.changedTouches)e.identifier===Ge&&(Ge=null,We=Oe=0,Lt.style.transform=""),e.identifier===Ce&&(Ce=null)});addEventListener("touchcancel",()=>{Ge=Ce=null,We=Oe=0,Lt.style.transform=""});var xt=new co,pn=z(0,-1,0);function En(t,e,o){xt.set(z(t,e+.45,o),pn),xt.far=40;let n=xt.intersectObjects(Be,!1)[0];return n?n.point.y:-1}function gn(t){for(let e=0;e<3;e++){for(let o of Ct){if(t.y<o.y0||t.y>=o.y1)continue;let n=o.bx-o.ax,s=o.bz-o.az,r=n*n+s*s||1e-9,i=((t.x-o.ax)*n+(t.z-o.az)*s)/r;i=Math.max(0,Math.min(1,i));let c=o.ax+n*i,l=o.az+s*i,u=t.x-c,a=t.z-l,f=Math.hypot(u,a);f<tt&&f>1e-6&&(t.x=c+u/f*tt,t.z=l+a/f*tt)}for(let o of It){if(t.y<o.y0||t.y>=o.y1)continue;let n=t.x-o.x,s=t.z-o.z,r=Math.hypot(n,s),i=o.r+tt;r<i&&r>1e-6&&(t.x=o.x+n/r*i,t.z=o.z+s/r*i)}}}function _o(t){let e=0,o=0;($.KeyW||$.ArrowUp)&&(o-=1),($.KeyS||$.ArrowDown)&&(o+=1),($.KeyA||$.ArrowLeft)&&(e-=1),($.KeyD||$.ArrowRight)&&(e+=1),e+=We,o+=Oe;let n=Math.hypot(e,o);n>1&&(e/=n,o/=n);let s=$.ShiftLeft||$.ShiftRight||Math.hypot(We,Oe)>.95?4.6:2.3,r=Math.sin(B.yaw),i=Math.cos(B.yaw);if(e||o)for(let l=0;l<3;l++)B.x+=(e*i+o*r)*s*t/3,B.z+=(-e*r+o*i)*s*t/3,gn(B);B.vy-=9.8*t,B.y+=B.vy*t;let c=En(B.x,B.y-B.vy*t,B.z);B.y<=c&&(B.y=c,B.vy=0),B.y<-5&&ut("ext"),q.position.set(B.x,B.y+dn,B.z),q.rotation.set(B.pitch,B.yaw,0)}window.__game={player:B,go:ut,segs:Ct,circles:It,update:_o,keys:$,scene:C,camera:q,renderer:X,QUAL:Pt};var wn=document.getElementById("spp"),at=null;function yn(){let t=(ce.get("cam")||"").split(",").map(Number),e=(ce.get("look")||"").split(",").map(Number);return t.length===3&&!t.some(isNaN)?(q.position.set(...t),e.length===3&&q.lookAt(...e),ce.get("fov")&&(q.fov=+ce.get("fov")),q.updateProjectionMatrix(),!0):!1}addEventListener("resize",()=>{q.aspect=innerWidth/innerHeight,q.updateProjectionMatrix(),X.setSize(innerWidth,innerHeight),at?.resize()});var xn=new lo,vn=0,vt=performance.now(),Mt=0;window.__fps=0;var Ao=new j;async function Mn(){k&&(at=await(await import("./ultra-MXLLBKYJ.js")).setupUltra({THREE:ho,renderer:X,scene:C,camera:q,sun:ye,sunDir:nt,reflector:ze,water:De,pointLights:Uo,M:h,Q:ce,SHOT:je,hudS:wn})),requestAnimationFrame(Do)}function Do(){let t=Math.min(xn.getDelta(),.05);je&&yn()||_o(t),q.updateMatrixWorld();let e=!1;{let n=Ao.elements,s=q.matrixWorld.elements;for(let r=0;r<16;r++)if(Math.abs(n[r]-s[r])>1e-4){e=!0;break}}e&&Ao.copy(q.matrixWorld),at?at.render(e):X.render(C,q),Mt++;let o=performance.now();o-vt>1e3&&(window.__fps=Mt*1e3/(o-vt),Mt=0,vt=o),++vn===3&&(document.getElementById("loading").style.display="none",window.__ready=!0),requestAnimationFrame(Do)}Mn()});export default Tn();
