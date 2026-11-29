import{$ as qs,$a as Fi,A as Pe,Aa as en,B as H,Ba as tn,C as me,Ca as rn,D as Os,E as nt,Ea as on,F as So,G as Ls,H as zs,I as Pi,J as at,K as X,L as Q,M as Us,N as W,O as ks,P as lt,Q as Vs,R as Ii,S as Ri,Sa as Re,T as Ei,Ta as oe,Ua as sn,V as Hs,W as Ws,Xa as nn,Y as L,Ya as an,Z as Gs,_ as D,a as A,aa as js,ba as Ys,bb as ln,c as pu,ca as Ye,d as We,da as pe,db as cn,ea as Xs,f as Zt,fa as $s,fb as un,g as wi,ga as G,gb as fn,h as _i,hb as Ce,i as ce,ia as de,j as Si,k as Mi,ka as Qs,l as Ps,la as Xe,lb as N,m as Kt,ma as ve,n as Jt,na as re,o as wo,oa as ue,p as _o,pa as Mo,q as Is,qa as Ie,r as Rs,ra as Ci,s as Es,t as Cs,u as Ds,ua as Zs,v as Fs,va as Di,w as Bs,wa as bt,x as Ns,xa as te,y as Ai,ya as Ks,z as he,za as Js}from"./chunk-D43L326U.js";var Bi,hn=A(()=>{N();Bi=class extends an{constructor(e){super(e),this.type=Q}parse(e){let r=function(_,M){switch(_){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(M||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(M||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(M||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(M||""))}},u=function(_,M,S){M=M||1024;let w=_.pos,E=-1,C=0,F="",B=String.fromCharCode.apply(null,new Uint16Array(_.subarray(w,w+128)));for(;0>(E=B.indexOf(`
`))&&C<M&&w<_.byteLength;)F+=B,C+=B.length,w+=128,B=String.fromCharCode.apply(null,new Uint16Array(_.subarray(w,w+128)));return-1<E?(S!==!1&&(_.pos+=C+E+1),F+B.slice(0,E)):!1},a=function(_){let M=/^#\?(\S+)/,S=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,I=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,w=/^\s*FORMAT=(\S+)\s*$/,E=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,C={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},F,B;for((_.pos>=_.byteLength||!(F=u(_)))&&r(1,"no header found"),(B=F.match(M))||r(3,"bad initial token"),C.valid|=1,C.programtype=B[1],C.string+=F+`
`;F=u(_),F!==!1;){if(C.string+=F+`
`,F.charAt(0)==="#"){C.comments+=F+`
`;continue}if((B=F.match(S))&&(C.gamma=parseFloat(B[1])),(B=F.match(I))&&(C.exposure=parseFloat(B[1])),(B=F.match(w))&&(C.valid|=2,C.format=B[1]),(B=F.match(E))&&(C.valid|=4,C.height=parseInt(B[1],10),C.width=parseInt(B[2],10)),C.valid&2&&C.valid&4)break}return C.valid&2||r(3,"missing format specifier"),C.valid&4||r(3,"missing image size specifier"),C},d=function(_,M,S){let I=M;if(I<8||I>32767||_[0]!==2||_[1]!==2||_[2]&128)return new Uint8Array(_);I!==(_[2]<<8|_[3])&&r(3,"wrong scanline width");let w=new Uint8Array(4*M*S);w.length||r(4,"unable to allocate buffer space");let E=0,C=0,F=4*I,B=new Uint8Array(4),ee=new Uint8Array(F),le=S;for(;le>0&&C<_.byteLength;){C+4>_.byteLength&&r(1),B[0]=_[C++],B[1]=_[C++],B[2]=_[C++],B[3]=_[C++],(B[0]!=2||B[1]!=2||(B[2]<<8|B[3])!=I)&&r(3,"bad rgbe scanline format");let V=0,Z;for(;V<F&&C<_.byteLength;){Z=_[C++];let k=Z>128;if(k&&(Z-=128),(Z===0||V+Z>F)&&r(3,"bad scanline data"),k){let J=_[C++];for(let ye=0;ye<Z;ye++)ee[V++]=J}else ee.set(_.subarray(C,C+Z),V),V+=Z,C+=Z}let O=I;for(let k=0;k<O;k++){let J=0;w[E]=ee[k+J],J+=I,w[E+1]=ee[k+J],J+=I,w[E+2]=ee[k+J],J+=I,w[E+3]=ee[k+J],E+=4}le--}return w},g=function(_,M,S,I){let w=_[M+3],E=Math.pow(2,w-128)/255;S[I+0]=_[M+0]*E,S[I+1]=_[M+1]*E,S[I+2]=_[M+2]*E,S[I+3]=1},y=function(_,M,S,I){let w=_[M+3],E=Math.pow(2,w-128)/255;S[I+0]=re.toHalfFloat(Math.min(_[M+0]*E,65504)),S[I+1]=re.toHalfFloat(Math.min(_[M+1]*E,65504)),S[I+2]=re.toHalfFloat(Math.min(_[M+2]*E,65504)),S[I+3]=re.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;let b=a(m),p=b.width,v=b.height,x=d(m.subarray(m.pos),p,v),T,R,P;switch(this.type){case X:P=x.length/4;let _=new Float32Array(P*4);for(let S=0;S<P;S++)g(x,S*4,_,S*4);T=_,R=X;break;case Q:P=x.length/4;let M=new Uint16Array(P*4);for(let S=0;S<P;S++)y(x,S*4,M,S*4);T=M,R=Q;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:p,height:v,data:T,header:b.string,gamma:b.gamma,exposure:b.exposure,type:R,colorSpace:Hs,minFilter:me,magFilter:me,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}}});var Ue,Ni=A(()=>{Ue={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`}});var be,gu,Ao,vu,ne,De=A(()=>{N();be=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},gu=new ln(-1,1,1,-1,0,1),Ao=class extends Ie{constructor(){super(),this.setAttribute("position",new Mo([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Mo([0,2,0,0,2,0],2))}},vu=new Ao,ne=class{constructor(e){this._mesh=new bt(vu,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,gu)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}});var Oi,mn=A(()=>{N();De();Oi=class extends be{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof oe?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Re.clone(e.uniforms),this.material=new oe({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ne(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});var ei,Li,dn=A(()=>{De();ei=class extends be{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let o=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,l;this.inverse?(r=0,l=1):(r=1,l=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(o.REPLACE,o.REPLACE,o.REPLACE),s.buffers.stencil.setFunc(o.ALWAYS,r,4294967295),s.buffers.stencil.setClear(l),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(o.EQUAL,1,4294967295),s.buffers.stencil.setOp(o.KEEP,o.KEEP,o.KEEP),s.buffers.stencil.setLocked(!0)}},Li=class extends be{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}});var zi,pn=A(()=>{N();Ni();mn();dn();zi=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new L);this._width=i.width,this._height=i.height,t=new pe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Q}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Oi(Ue),this.copyPass.material.blending=ce,this.timer=new cn}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let o=0,s=this.passes.length;o<s;o++){let r=this.passes[o];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(o),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),r.needsSwap){if(i){let l=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}ei!==void 0&&(r instanceof ei?i=!0:r instanceof Li&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new L);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,o=this._height*this._pixelRatio;this.renderTarget1.setSize(i,o),this.renderTarget2.setSize(i,o);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,o)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});var Ui,gn=A(()=>{N();De();Ui=class extends be{constructor(e,t,i=null,o=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=o,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new de}render(e,t,i){let o=e.autoClear;e.autoClear=!1;let s,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=o}}});function vn(n=5){let e=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),t=xu(e),i=t.length,o=new Uint8Array(i*4);for(let r=0;r<i;++r){let l=t[r],c=2*Math.PI*l/i,f=new D(Math.cos(c),Math.sin(c),0).normalize();o[r*4]=(f.x*.5+.5)*255,o[r*4+1]=(f.y*.5+.5)*255,o[r*4+2]=127,o[r*4+3]=255}let s=new te(o,e,e);return s.wrapS=he,s.wrapT=he,s.needsUpdate=!0,s}function xu(n){let e=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),t=e*e,i=Array(t).fill(0),o=Math.floor(e/2),s=e-1;for(let r=1;r<=t;){if(o===-1&&s===e?(s=e-2,o=0):(s===e&&(s=0),o<0&&(o=e-1)),i[o*e+s]!==0){s-=2,o++;continue}else i[o*e+s]=r++;s++,o--}return i}var ti,ii,ki,xn=A(()=>{N();ti={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new L},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new G},cameraProjectionMatrixInverse:{value:new G},cameraWorldMatrix:{value:new G},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new D(-1,-1,-1)},sceneBoxMax:{value:new D(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				#if PERSPECTIVE_CAMERA == 1
					vec3 viewDir = normalize(-viewPos.xyz);
				#else
					vec3 viewDir = vec3(0., 0., 1.);
				#endif
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},ii={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},ki={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`}});function Po(n,e,t){let i=yu(n,e,t),o="vec3[SAMPLES](";for(let s=0;s<n;s++){let r=i[s];o+=`vec3(${r.x}, ${r.y}, ${r.z})${s<n-1?",":")"}`}return o}function yu(n,e,t){let i=[];for(let o=0;o<n;o++){let s=2*Math.PI*e*o/n,r=Math.pow(o/(n-1),t);i.push(new D(Math.cos(s),Math.sin(s),r))}return i}var ri,yn=A(()=>{N();ri={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:Po(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new L},cameraProjectionMatrixInverse:{value:new G},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`}});var Vi,bn=A(()=>{Vi=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let i,o,s,r=.5*(Math.sqrt(3)-1),l=(e+t)*r,c=Math.floor(e+l),f=Math.floor(t+l),h=(3-Math.sqrt(3))/6,u=(c+f)*h,a=c-u,d=f-u,g=e-a,y=t-d,m,b;g>y?(m=1,b=0):(m=0,b=1);let p=g-m+h,v=y-b+h,x=g-1+2*h,T=y-1+2*h,R=c&255,P=f&255,_=this.perm[R+this.perm[P]]%12,M=this.perm[R+m+this.perm[P+b]]%12,S=this.perm[R+1+this.perm[P+1]]%12,I=.5-g*g-y*y;I<0?i=0:(I*=I,i=I*I*this._dot(this.grad3[_],g,y));let w=.5-p*p-v*v;w<0?o=0:(w*=w,o=w*w*this._dot(this.grad3[M],p,v));let E=.5-x*x-T*T;return E<0?s=0:(E*=E,s=E*E*this._dot(this.grad3[S],x,T)),70*(i+o+s)}noise3d(e,t,i){let o,s,r,l,f=(e+t+i)*.3333333333333333,h=Math.floor(e+f),u=Math.floor(t+f),a=Math.floor(i+f),d=1/6,g=(h+u+a)*d,y=h-g,m=u-g,b=a-g,p=e-y,v=t-m,x=i-b,T,R,P,_,M,S;p>=v?v>=x?(T=1,R=0,P=0,_=1,M=1,S=0):p>=x?(T=1,R=0,P=0,_=1,M=0,S=1):(T=0,R=0,P=1,_=1,M=0,S=1):v<x?(T=0,R=0,P=1,_=0,M=1,S=1):p<x?(T=0,R=1,P=0,_=0,M=1,S=1):(T=0,R=1,P=0,_=1,M=1,S=0);let I=p-T+d,w=v-R+d,E=x-P+d,C=p-_+2*d,F=v-M+2*d,B=x-S+2*d,ee=p-1+3*d,le=v-1+3*d,V=x-1+3*d,Z=h&255,O=u&255,k=a&255,J=this.perm[Z+this.perm[O+this.perm[k]]]%12,ye=this.perm[Z+T+this.perm[O+R+this.perm[k+P]]]%12,fe=this.perm[Z+_+this.perm[O+M+this.perm[k+S]]]%12,je=this.perm[Z+1+this.perm[O+1+this.perm[k+1]]]%12,Se=.6-p*p-v*v-x*x;Se<0?o=0:(Se*=Se,o=Se*Se*this._dot3(this.grad3[J],p,v,x));let Me=.6-I*I-w*w-E*E;Me<0?s=0:(Me*=Me,s=Me*Me*this._dot3(this.grad3[ye],I,w,E));let Le=.6-C*C-F*F-B*B;Le<0?r=0:(Le*=Le,r=Le*Le*this._dot3(this.grad3[fe],C,F,B));let ze=.6-ee*ee-le*le-V*V;return ze<0?l=0:(ze*=ze,l=ze*ze*this._dot3(this.grad3[je],ee,le,V)),32*(o+s+r+l)}noise4d(e,t,i,o){let s=this.grad4,r=this.simplex,l=this.perm,c=(Math.sqrt(5)-1)/4,f=(5-Math.sqrt(5))/20,h,u,a,d,g,y=(e+t+i+o)*c,m=Math.floor(e+y),b=Math.floor(t+y),p=Math.floor(i+y),v=Math.floor(o+y),x=(m+b+p+v)*f,T=m-x,R=b-x,P=p-x,_=v-x,M=e-T,S=t-R,I=i-P,w=o-_,E=M>S?32:0,C=M>I?16:0,F=S>I?8:0,B=M>w?4:0,ee=S>w?2:0,le=I>w?1:0,V=E+C+F+B+ee+le,Z=r[V][0]>=3?1:0,O=r[V][1]>=3?1:0,k=r[V][2]>=3?1:0,J=r[V][3]>=3?1:0,ye=r[V][0]>=2?1:0,fe=r[V][1]>=2?1:0,je=r[V][2]>=2?1:0,Se=r[V][3]>=2?1:0,Me=r[V][0]>=1?1:0,Le=r[V][1]>=1?1:0,ze=r[V][2]>=1?1:0,Ti=r[V][3]>=1?1:0,st=M-Z+f,no=S-O+f,ao=I-k+f,lo=w-J+f,co=M-ye+2*f,uo=S-fe+2*f,fo=I-je+2*f,ho=w-Se+2*f,mo=M-Me+3*f,po=S-Le+3*f,go=I-ze+3*f,vo=w-Ti+3*f,xo=M-1+4*f,yo=S-1+4*f,bo=I-1+4*f,To=w-1+4*f,Ht=m&255,Wt=b&255,Gt=p&255,qt=v&255,uu=l[Ht+l[Wt+l[Gt+l[qt]]]]%32,fu=l[Ht+Z+l[Wt+O+l[Gt+k+l[qt+J]]]]%32,hu=l[Ht+ye+l[Wt+fe+l[Gt+je+l[qt+Se]]]]%32,mu=l[Ht+Me+l[Wt+Le+l[Gt+ze+l[qt+Ti]]]]%32,du=l[Ht+1+l[Wt+1+l[Gt+1+l[qt+1]]]]%32,jt=.6-M*M-S*S-I*I-w*w;jt<0?h=0:(jt*=jt,h=jt*jt*this._dot4(s[uu],M,S,I,w));let Yt=.6-st*st-no*no-ao*ao-lo*lo;Yt<0?u=0:(Yt*=Yt,u=Yt*Yt*this._dot4(s[fu],st,no,ao,lo));let Xt=.6-co*co-uo*uo-fo*fo-ho*ho;Xt<0?a=0:(Xt*=Xt,a=Xt*Xt*this._dot4(s[hu],co,uo,fo,ho));let $t=.6-mo*mo-po*po-go*go-vo*vo;$t<0?d=0:($t*=$t,d=$t*$t*this._dot4(s[mu],mo,po,go,vo));let Qt=.6-xo*xo-yo*yo-bo*bo-To*To;return Qt<0?g=0:(Qt*=Qt,g=Qt*Qt*this._dot4(s[du],xo,yo,bo,To)),27*(h+u+a+d+g)}_dot(e,t,i){return e[0]*t+e[1]*i}_dot3(e,t,i,o){return e[0]*t+e[1]*i+e[2]*o}_dot4(e,t,i,o,s){return e[0]*t+e[1]*i+e[2]*o+e[3]*s}}});var Tt,Tn=A(()=>{N();De();xn();yn();Ni();bn();Tt=class n extends be{constructor(e,t,i=512,o=512,s,r,l){super(),this.width=i,this.height=o,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=vn(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new pe(this.width,this.height,{type:Q,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new oe({defines:Object.assign({},ti.defines),uniforms:Re.clone(ti.uniforms),vertexShader:ti.vertexShader,fragmentShader:ti.fragmentShader,blending:ce,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new nn,this.normalMaterial.blending=ce,this.pdMaterial=new oe({defines:Object.assign({},ri.defines),uniforms:Re.clone(ri.uniforms),vertexShader:ri.vertexShader,fragmentShader:ri.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new oe({defines:Object.assign({},ii.defines),uniforms:Re.clone(ii.uniforms),vertexShader:ii.vertexShader,fragmentShader:ii.fragmentShader,blending:ce}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new oe({uniforms:Re.clone(Ue.uniforms),vertexShader:Ue.vertexShader,fragmentShader:Ue.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:_o,blendDst:Jt,blendEquation:Kt,blendSrcAlpha:wo,blendDstAlpha:Jt,blendEquationAlpha:Kt}),this.blendMaterial=new oe({uniforms:Re.clone(ki.uniforms),vertexShader:ki.vertexShader,fragmentShader:ki.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Ps,blendSrc:_o,blendDst:Jt,blendEquation:Kt,blendSrcAlpha:wo,blendDstAlpha:Jt,blendEquationAlpha:Kt}),this._fsQuad=new ne(null),this._originalClearColor=new de,this.setGBuffer(s?s.depthTexture:void 0,s?s.normalTexture:void 0),r!==void 0&&this.updateGtaoMaterial(r),l!==void 0&&this.updatePdMaterial(l)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let o=new on;o.format=ks,o.type=Us,this.normalRenderTarget=new pe(this.width,this.height,{minFilter:H,magFilter:H,type:Q,depthTexture:o})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let i=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Po(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,i){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case n.OUTPUT.Off:break;case n.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=ce,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=ce,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=ce,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=ce,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=ce,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,i,o,s){e.getClearColor(this._originalClearColor);let r=e.getClearAlpha(),l=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,o!=null&&(e.setClearColor(o),e.setClearAlpha(s||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=l,e.setClearColor(this._originalClearColor),e.setClearAlpha(r)}_renderOverride(e,t,i,o,s){e.getClearColor(this._originalClearColor);let r=e.getClearAlpha(),l=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,o=t.clearColor||o,s=t.clearAlpha||s,o!=null&&(e.setClearColor(o),e.setClearAlpha(s||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=l,e.setClearColor(this._originalClearColor),e.setClearAlpha(r)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(i){(i.isPoints||i.isLine||i.isLine2)&&i.visible&&(i.visible=!1,t.push(i))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new Vi,i=e*e*4,o=new Uint8Array(i);for(let r=0;r<e;r++)for(let l=0;l<e;l++){let c=r,f=l;o[(r*e+l)*4]=(t.noise(c,f)*.5+.5)*255,o[(r*e+l)*4+1]=(t.noise(c+e,f)*.5+.5)*255,o[(r*e+l)*4+2]=(t.noise(c,f+e)*.5+.5)*255,o[(r*e+l)*4+3]=(t.noise(c+e,f+e)*.5+.5)*255}let s=new te(o,e,e,W,nt);return s.wrapS=he,s.wrapT=he,s.needsUpdate=!0,s}};Tt.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5}});var wn,_n=A(()=>{N();wn={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new de(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`}});var wt,Sn=A(()=>{N();De();Ni();_n();wt=class n extends be{constructor(e,t=1,i,o){super(),this.strength=t,this.radius=i,this.threshold=o,this.resolution=e!==void 0?new L(e.x,e.y):new L(256,256),this.clearColor=new de(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new pe(s,r,{type:Q,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new pe(s,r,{type:Q,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let a=new pe(s,r,{type:Q,depthBuffer:!1});a.texture.name="UnrealBloomPass.v"+h,a.texture.generateMipmaps=!1,this.renderTargetsVertical.push(a),s=Math.round(s/2),r=Math.round(r/2)}let l=wn;this.highPassUniforms=Re.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=o,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new oe({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new L(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let f=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=f,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Re.clone(Ue.uniforms),this.blendMaterial=new oe({uniforms:this.copyUniforms,vertexShader:Ue.vertexShader,fragmentShader:Ue.fragmentShader,premultipliedAlpha:!0,blending:Mi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new de,this._oldClearAlpha=1,this._basic=new Di,this._fsQuad=new ne(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),o=Math.round(t/2);this.renderTargetBright.setSize(i,o);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,o),this.renderTargetsVertical[s].setSize(i,o),this.separableBlurMaterials[s].uniforms.invSize.value=new L(1/i,1/o),i=Math.round(i/2),o=Math.round(o/2)}render(e,t,i,o,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let l=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),l=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(i*i))/i);let o=[],s=[];for(let r=1;r<e;r+=2){let l=t[r],c=r+1<e?t[r+1]:0,f=l+c;o.push((r*l+(r+1)*c)/f),s.push(f)}return new oe({defines:{KERNEL_PAIRS:o.length},uniforms:{colorTexture:{value:null},invSize:{value:new L(.5,.5)},direction:{value:new L(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:o},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new oe({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};wt.BlurDirectionX=new L(1,0);wt.BlurDirectionY=new L(0,1)});var oi,Mn=A(()=>{oi={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`}});var Hi,An=A(()=>{N();De();Mn();Hi=class extends be{constructor(){super(),this.isOutputPass=!0,this.uniforms=Re.clone(oi.uniforms),this.material=new sn({name:oi.name,uniforms:this.uniforms,vertexShader:oi.vertexShader,fragmentShader:oi.fragmentShader}),this._fsQuad=new ne(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},js.getTransfer(this._outputColorSpace)===Ws&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Rs?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Es?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Cs?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ds?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Bs?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ns?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Fs&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});var _t,si,Wi,Gi=A(()=>{_t=Math.pow(2,-24),si=Symbol("SKIP_GENERATION"),Wi={strategy:0,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[si]:!1}});function K(n,e,t){return t.min.x=e[n],t.min.y=e[n+1],t.min.z=e[n+2],t.max.x=e[n+3],t.max.y=e[n+4],t.max.z=e[n+5],t}function ni(n){let e=-1,t=-1/0;for(let i=0;i<3;i++){let o=n[i+3]-n[i];o>t&&(t=o,e=i)}return e}function Io(n,e,t){for(let i=0;i<3;i++){let o=e[n+2*i],s=e[n+2*i+1],r=o-s,l=o+s;r<t[i]&&(t[i]=r),l>t[i+3]&&(t[i+3]=l)}}function qi(n){let e=n[3]-n[0],t=n[4]-n[1],i=n[5]-n[2];return 2*(e*t+t*i+i*e)}var $e=A(()=>{});function U(n,e){return e[n+15]===65535}function q(n,e){return e[n+6]}function $(n,e){return e[n+14]}function j(n){return n+8}function Y(n,e){let t=e[n+6];return n+t*8}function Qe(n,e){return e[n+7]}var Te=A(()=>{});function ji(n,e,t,i,o){let s=1/0,r=1/0,l=1/0,c=-1/0,f=-1/0,h=-1/0,u=1/0,a=1/0,d=1/0,g=-1/0,y=-1/0,m=-1/0,b=n.offset||0;for(let p=(e-b)*6,v=(e+t-b)*6;p<v;p+=6){let x=n[p+0],T=n[p+1],R=x-T,P=x+T;R<s&&(s=R),P>c&&(c=P),x<u&&(u=x),x>g&&(g=x);let _=n[p+2],M=n[p+3],S=_-M,I=_+M;S<r&&(r=S),I>f&&(f=I),_<a&&(a=_),_>y&&(y=_);let w=n[p+4],E=n[p+5],C=w-E,F=w+E;C<l&&(l=C),F>h&&(h=F),w<d&&(d=w),w>m&&(m=w)}i[0]=s,i[1]=r,i[2]=l,i[3]=c,i[4]=f,i[5]=h,o[0]=u,o[1]=a,o[2]=d,o[3]=g,o[4]=y,o[5]=m}var Pn=A(()=>{});function wu(n,e,t,i){for(let o=0;o<3;o++){let s=e[n+2*o],r=e[n+2*o+1],l=s-r,c=s+r;l<t[i+o]&&(t[i+o]=l),c>t[i+o+3]&&(t[i+o+3]=c)}}function En(n,e){let t=n[e+3]-n[e],i=n[e+4]-n[e+1],o=n[e+5]-n[e+2];return 2*(t*i+i*o+o*t)}function Dn(n,e,t,i,o,s){let r=-1,l=0;if(s===0)r=ni(e),r!==-1&&(l=(e[r]+e[r+3])/2);else if(s===1)r=ni(n),r!==-1&&(l=_u(t,i,o,r));else if(s===2){let c=qi(n),f=1.25*o,h=t.offset||0,u=(i-h)*6,a=(i+o-h)*6;for(let d=0;d<3;d++){let g=e[d],b=(e[d+3]-g)/Ve;if(o<Eo){for(let p=0;p<o;p++){let v=u+p*6,x=t[v+2*d],T=p;for(;T>0&&t[Ze[T-1]+2*d]>x;)Ze[T]=Ze[T-1],T--;Ze[T]=v}for(let p=0;p<3;p++)Be[p]=1/0,Be[p+3]=-1/0,Yi[p]=1/0,Yi[p+3]=-1/0;for(let p=o-1;p>=0;p--)Io(Ze[p],t,Yi),Rn.set(Yi,p*6);for(let p=0;p<o-1;p++){Io(Ze[p],t,Be);let v=t[Ze[p+1]+2*d];if(t[Ze[p]+2*d]===v)continue;let x=p+1,T=o-x,R=qi(Be)/c,P=En(Rn,x*6)/c,_=1+1.25*(R*x+P*T);_<f&&(r=d,f=_,l=v)}}else{for(let x=0;x<Ve;x++){Ro[x]=0;for(let T=0;T<3;T++)ke[x*6+T]=1/0,ke[x*6+T+3]=-1/0}for(let x=u;x<a;x+=6){let P=~~((t[x+2*d]-g)/b);P>=Ve&&(P=Ve-1),Ro[P]++,wu(x,t,ke,P*6)}let p=(Ve-1)*6;for(let x=0;x<6;x++)St[p+x]=ke[p+x];for(let x=Ve-2;x>=0;x--){let T=x*6,R=T+6;for(let P=0;P<3;P++)St[T+P]=Math.min(ke[T+P],St[R+P]),St[T+P+3]=Math.max(ke[T+P+3],St[R+P+3])}let v=0;for(let x=0;x<Ve-1;x++){let T=x*6,R=Ro[x];if(R!==0)for(let I=0;I<3;I++)v===0?(Be[I]=ke[T+I],Be[I+3]=ke[T+I+3]):(Be[I]=Math.min(Be[I],ke[T+I]),Be[I+3]=Math.max(Be[I+3],ke[T+I+3]));v+=R;let P=0,_=0;v!==0&&(P=qi(Be)/c);let M=o-v;M!==0&&(_=En(St,T+6)/c);let S=1+1.25*(P*v+_*M);S<f&&(r=d,f=S,l=g+b+x*b)}}}}else typeof s=="function"?{axis:r,pos:l}=s(n,e,t,i,o,t.offset):console.warn(`BVH: Invalid build strategy value ${s} used.`);return{axis:r,pos:l}}function _u(n,e,t,i){let o=0,s=n.offset;for(let r=e,l=e+t;r<l;r++)o+=n[(r-s)*6+i*2];return o/t}var Ve,Eo,Ro,ke,St,Be,Yi,Ze,Rn,Fn=A(()=>{$e();Ve=8,Eo=8,Ro=new Int32Array(Ve),ke=new Float32Array(Ve*6),St=new Float32Array(Ve*6),Be=new Float32Array(6),Yi=new Float32Array(6),Ze=new Int32Array(Eo),Rn=new Float32Array(Eo*6)});function Bn(n,e,t,i,o,s){let r=i,l=i+o-1,c=s.pos,f=s.axis*2,h=t.offset||0;for(;;){for(;r<=l&&t[(r-h)*6+f]<c;)r++;for(;r<=l&&t[(l-h)*6+f]>=c;)l--;if(r<l){for(let u=0;u<e;u++){let a=n[r*e+u];n[r*e+u]=n[l*e+u],n[l*e+u]=a}for(let u=0;u<6;u++){let a=r-h,d=l-h,g=t[a*6+u];t[a*6+u]=t[d*6+u],t[d*6+u]=g}r++,l--}else return r}}var Nn=A(()=>{});function Mu(n,e,t,i,o,s){let{maxDepth:r,verbose:l,targetLeafSize:c,_strictLeafSize:f=1/0,strategy:h,onProgress:u,useSharedArrayBuffer:a=!1}=o,d=n.primitiveBuffer,g=n.primitiveBufferStride,y=a?SharedArrayBuffer:ArrayBuffer,m=new y(32*Math.max(1,2*Math.ceil(i)-1)),b=new Float32Array(m),p=new Uint32Array(m),v=new Uint16Array(m),x=0,T=!1;return ji(e,t,i,Mt,Xi),_(t,i,0),m.slice(0,x*32);function R(M){u&&u((M-s.offset)/s.count)}function P(M,S,I){let w=M*2;p[M+6]=S,v[w+14]=I,v[w+15]=65535,R(S+I)}function _(M,S,I){let w=x++,E=w*8;b.set(Mt,E),!T&&I>=r&&(T=!0,l&&console.warn(`BVH: Max depth of ${r} reached when generating BVH. Consider increasing maxDepth.`));let C=S>f;if(S<=c&&!C||I>=r){P(E,M,S);return}let F=Dn(Mt,Xi,e,M,S,h),B=F.axis===-1?-1:Bn(d,g,e,M,S,F);if(F.axis===-1||B===M||B===M+S){if(!C){P(E,M,S);return}F.axis=Math.max(0,ni(Mt)),B=M+Math.max(1,Math.floor(S/2))}p[E+7]=F.axis;let ee=B-M;ji(e,M,ee,Mt,Xi),_(M,ee,I+1);let le=x-w;if(le>Su)throw new Error("MeshBVH: Cannot store relative child node offset greater than 32 bits.");p[E+6]=le;let V=S-ee;ji(e,B,V,Mt,Xi),_(B,V,I+1)}}function On(n,e){let t=n.getRootRanges(e.range),i=t[0],o=t[t.length-1],s={offset:i.offset,count:o.offset+o.count-i.offset},r=new Float32Array(6*s.count);r.offset=s.offset,n.computePrimitiveBounds(s.offset,s.count,r),n._roots=t.map(l=>Mu(n,r,l.offset,l.count,e,s))}var Su,Mt,Xi,Ln=A(()=>{Pn();Fn();$e();Nn();Su=Math.pow(2,32),Mt=new Float32Array(6),Xi=new Float32Array(6)});var Ke,$i=A(()=>{Ke=class{constructor(e){this._getNewPrimitive=e,this._primitives=[]}getPrimitive(){let e=this._primitives;return e.length===0?this._getNewPrimitive():e.pop()}releasePrimitive(e){this._primitives.push(e)}}});var Co,z,Ge=A(()=>{Co=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let e=[],t=null;this.setBuffer=i=>{t&&e.push(t),t=i,this.float32Array=new Float32Array(i),this.uint16Array=new Uint16Array(i),this.uint32Array=new Uint32Array(i)},this.clearBuffer=()=>{t=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,e.length!==0&&this.setBuffer(e.pop())}}},z=new Co});function zn(n,e,t,i,o,s){Je=Qi.getPrimitive(),Pt=Qi.getPrimitive(),At.push(Je,Pt),z.setBuffer(n._roots[e]);let r=Do(0,n.geometry,t,i,o,s);z.clearBuffer(),Qi.releasePrimitive(Je),Qi.releasePrimitive(Pt),At.pop(),At.pop();let l=At.length;return l>0&&(Pt=At[l-1],Je=At[l-2]),r}function Do(n,e,t,i,o=null,s=0,r=0){let{float32Array:l,uint16Array:c,uint32Array:f}=z,h=n*2;if(U(h,c)){let a=q(n,f),d=$(h,c);return K(n,l,Je),i(a,d,!1,r,s+n/8,Je)}else{let S=function(w){let{uint16Array:E,uint32Array:C}=z,F=w*2;for(;!U(F,E);)w=j(w),F=w*2;return q(w,C)},I=function(w){let{uint16Array:E,uint32Array:C}=z,F=w*2;for(;!U(F,E);)w=Y(w,C),F=w*2;return q(w,C)+$(F,E)},a=j(n),d=Y(n,f),g=a,y=d,m,b,p,v;if(o&&(p=Je,v=Pt,K(g,l,p),K(y,l,v),m=o(p),b=o(v),b<m)){g=d,y=a;let w=m;m=b,b=w,p=v}p||(p=Je,K(g,l,p));let x=U(g*2,c),T=t(p,x,m,r+1,s+g/8),R;if(T===2){let w=S(g),C=I(g)-w;R=i(w,C,!0,r+1,s+g/8,p)}else R=T&&Do(g,e,t,i,o,s,r+1);if(R)return!0;v=Pt,K(y,l,v);let P=U(y*2,c),_=t(v,P,b,r+1,s+y/8),M;if(_===2){let w=S(y),C=I(y)-w;M=i(w,C,!0,r+1,s+y/8,v)}else M=_&&Do(y,e,t,i,o,s,r+1);return!!M}}var Je,Pt,At,Qi,Un=A(()=>{N();$e();$i();Te();Ge();At=[],Qi=new Ke(()=>new ve)});function kn(n,e,t,i){if(No)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");No=!0;let o=n._roots,s=e._roots,r,l=0,c=0,f=new G().copy(t).invert();for(let h=0,u=o.length;h<u;h++){ai.setBuffer(o[h]),c=0;let a=et.getPrimitive();K(0,ai.float32Array,a),a.applyMatrix4(f);for(let d=0,g=s.length;d<g&&(Ki.setBuffer(s[d]),r=Ne(0,0,t,f,i,l,c,0,0,a),Ki.clearBuffer(),c+=s[d].byteLength/32,!r);d++);if(et.releasePrimitive(a),ai.clearBuffer(),l+=o[h].byteLength/32,r)break}return No=!1,r}function Ne(n,e,t,i,o,s=0,r=0,l=0,c=0,f=null,h=!1){let u,a;h?(u=Ki,a=ai):(u=ai,a=Ki);let d=u.float32Array,g=u.uint32Array,y=u.uint16Array,m=a.float32Array,b=a.uint32Array,p=a.uint16Array,v=n*2,x=e*2,T=U(v,y),R=U(x,p),P=!1;if(R&&T)h?P=o(q(e,b),$(e*2,p),q(n,g),$(n*2,y),c,r+e/8,l,s+n/8):P=o(q(n,g),$(n*2,y),q(e,b),$(e*2,p),l,s+n/8,c,r+e/8);else if(R){let _=et.getPrimitive();K(e,m,_),_.applyMatrix4(t);let M=j(n),S=Y(n,g);K(M,d,It),K(S,d,Rt);let I=_.intersectsBox(It),w=_.intersectsBox(Rt);P=I&&Ne(e,M,i,t,o,r,s,c,l+1,_,!h)||w&&Ne(e,S,i,t,o,r,s,c,l+1,_,!h),et.releasePrimitive(_)}else{let _=j(e),M=Y(e,b);K(_,m,Fo),K(M,m,Bo);let S=f.intersectsBox(Fo),I=f.intersectsBox(Bo);if(S&&I)P=Ne(n,_,t,i,o,s,r,l,c+1,f,h)||Ne(n,M,t,i,o,s,r,l,c+1,f,h);else if(S)if(T)P=Ne(n,_,t,i,o,s,r,l,c+1,f,h);else{let w=et.getPrimitive();w.copy(Fo).applyMatrix4(t);let E=j(n),C=Y(n,g);K(E,d,It),K(C,d,Rt);let F=w.intersectsBox(It),B=w.intersectsBox(Rt);P=F&&Ne(_,E,i,t,o,r,s,c,l+1,w,!h)||B&&Ne(_,C,i,t,o,r,s,c,l+1,w,!h),et.releasePrimitive(w)}else if(I)if(T)P=Ne(n,M,t,i,o,s,r,l,c+1,f,h);else{let w=et.getPrimitive();w.copy(Bo).applyMatrix4(t);let E=j(n),C=Y(n,g);K(E,d,It),K(C,d,Rt);let F=w.intersectsBox(It),B=w.intersectsBox(Rt);P=F&&Ne(M,E,i,t,o,r,s,c,l+1,w,!h)||B&&Ne(M,C,i,t,o,r,s,c,l+1,w,!h),et.releasePrimitive(w)}}return P}var ai,Ki,et,It,Rt,Fo,Bo,No,Vn=A(()=>{N();Ge();Te();$e();$i();ai=new z.constructor,Ki=new z.constructor,et=new Ke(()=>new ve),It=new ve,Rt=new ve,Fo=new ve,Bo=new ve,No=!1});var Ji,Hn=A(()=>{Te();Ji=new class{constructor(){let n=null,e=null,t=null,i=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(s,r)=>{if(i)throw new Error("BVHTraversalHelper: cannot call setBVH during an active traversal.");this.root=r,this.buffer=n=s._roots[r],this.uint16Array=t=new Uint16Array(n),this.uint32Array=e=new Uint32Array(n)},this.reset=()=>{this.root=null,this.buffer=n=null,this.uint16Array=t=null,this.uint32Array=e=null},this.getRangeStart=s=>{let r=s*2;for(;!U(r,t);)s=j(s),r=s*2;return q(s,e)},this.getRangeEnd=s=>{let r=s*2;for(;!U(r,t);)s=Y(s,e),r=s*2;return q(s,e)+$(r,t)};let o=(s,r,l)=>{let c=r*2,f=U(c,t);if(!s(l,f,r)&&!f){let u=j(r),a=Y(r,e);o(s,u,l+1),o(s,a,l+1)}};this.traverseBuffer=s=>{if(i)throw new Error("BVHTraversalHelper: cannot start a traversal during an active traversal.");i=!0;try{o(s,0,0)}finally{i=!1}},this.traverse=s=>{this.traverseBuffer((r,l,c)=>{if(l){let f=c*2,h=e[c+6],u=t[f+14];return s(r,l,new Float32Array(n,c*4,6),h,u)}else{let f=Qe(c,e);return s(r,l,new Float32Array(n,c*4,6),f)}})}}}});var Wn,Gn=A(()=>{Wn="0.10.0"});var qn,Et,er,Oo=A(()=>{N();Gi();$e();Te();Ln();Un();Vn();Hn();Gn();qn=new ve,Et=new Float32Array(6);typeof window<"u"&&(window.__THREE_MESH_BVH__?console.warn("three-mesh-bvh: Multiple instances of three-mesh-bvh being imported."):window.__THREE_MESH_BVH__=Wn);er=class{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(e){e={...Wi,...e},On(this,e)}getRootRanges(){throw new Error("BVH: getRootRanges() not implemented")}writePrimitiveBounds(){throw new Error("BVH: writePrimitiveBounds() not implemented")}writePrimitiveRangeBounds(e,t,i,o){let s=1/0,r=1/0,l=1/0,c=-1/0,f=-1/0,h=-1/0;for(let u=e,a=e+t;u<a;u++){this.writePrimitiveBounds(u,Et,0);let[d,g,y,m,b,p]=Et;d<s&&(s=d),m>c&&(c=m),g<r&&(r=g),b>f&&(f=b),y<l&&(l=y),p>h&&(h=p)}return i[o+0]=s,i[o+1]=r,i[o+2]=l,i[o+3]=c,i[o+4]=f,i[o+5]=h,i}computePrimitiveBounds(e,t,i){let o=i.offset||0;for(let s=e,r=e+t;s<r;s++){this.writePrimitiveBounds(s,Et,0);let[l,c,f,h,u,a]=Et,d=(l+h)/2,g=(c+u)/2,y=(f+a)/2,m=(h-l)/2,b=(u-c)/2,p=(a-f)/2,v=(s-o)*6;i[v+0]=d,i[v+1]=m+(Math.abs(d)+m)*_t,i[v+2]=g,i[v+3]=b+(Math.abs(g)+b)*_t,i[v+4]=y,i[v+5]=p+(Math.abs(y)+p)*_t}return i}shiftPrimitiveOffsets(e){let t=this._indirectBuffer;if(t){if(t.BYTES_PER_ELEMENT===2&&t.some(i=>i+e>=2**16)){let i=t.buffer.constructor;t=new Uint32Array(new i(4*t.length)),t.set(this._indirectBuffer),this._indirectBuffer=t}for(let i=0,o=t.length;i<o;i++)t[i]+=e}else{let i=this._roots;for(let o=0;o<i.length;o++){let s=i[o],r=new Uint32Array(s),l=new Uint16Array(s),c=s.byteLength/32;for(let f=0;f<c;f++){let h=8*f,u=2*h;U(u,l)&&(r[h+6]+=e)}}}}traverse(e,t=0){Ji.setBVH(this,t),Ji.traverse(e),Ji.reset()}refit(){let e=this._roots;for(let t=0,i=e.length;t<i;t++){let o=e[t],s=new Uint32Array(o),r=new Uint16Array(o),l=new Float32Array(o),c=o.byteLength/32;for(let f=c-1;f>=0;f--){let h=f*8,u=h*2;if(U(u,r)){let d=q(h,s),g=$(u,r);this.writePrimitiveRangeBounds(d,g,Et,0),l.set(Et,h)}else{let d=j(h),g=Y(h,s);for(let y=0;y<3;y++){let m=l[d+y],b=l[d+y+3],p=l[g+y],v=l[g+y+3];l[h+y]=m<p?m:p,l[h+y+3]=b>v?b:v}}}}}getBoundingBox(e){return e.makeEmpty(),this._roots.forEach(i=>{K(0,new Float32Array(i),qn),e.union(qn)}),e}shapecast(e){let{boundsTraverseOrder:t,intersectsBounds:i,intersectsRange:o,intersectsPrimitive:s,scratchPrimitive:r,iterate:l}=e;if(o&&s){let u=o;o=(a,d,g,y,m)=>u(a,d,g,y,m)?!0:l(a,d,this,s,g,y,r)}else o||(s?o=(u,a,d,g)=>l(u,a,this,s,d,g,r):o=(u,a,d)=>d);let c=!1,f=0,h=this._roots;for(let u=0,a=h.length;u<a;u++){let d=h[u];if(c=zn(this,u,i,o,t,f),c)break;f+=d.byteLength/32}return c}bvhcast(e,t,i){let{intersectsRanges:o}=i;return kn(this,e,t,o)}}});function jn(){return typeof SharedArrayBuffer<"u"}var Yn=A(()=>{});function li(n){return n.index?n.index.count:n.attributes.position.count}function tt(n){return li(n)/3}function Lo(n,e=ArrayBuffer){return n>65535?new Uint32Array(new e(4*n)):new Uint16Array(new e(2*n))}function Xn(n,e){if(!n.index){let t=n.attributes.position.count,i=e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,o=Lo(t,i);n.setIndex(new ue(o,1));for(let s=0;s<t;s++)o[s]=s}}function Pu(n,e,t){let i=li(n)/t,o=e||n.drawRange,s=o.start/t,r=(o.start+o.count)/t,l=Math.max(0,s),c=Math.min(i,r)-l;return{offset:Math.floor(l),count:Math.floor(c)}}function Iu(n,e){return n.groups.map(t=>({offset:t.start/e,count:t.count/e}))}function zo(n,e,t){let i=Pu(n,e,t),o=Iu(n,t);if(!o.length)return[i];let s=[],r=i.offset,l=i.offset+i.count,c=li(n)/t,f=[];for(let a of o){let{offset:d,count:g}=a,y=d,m=isFinite(g)?g:c-d,b=d+m;y<l&&b>r&&(f.push({pos:Math.max(r,y),isStart:!0}),f.push({pos:Math.min(l,b),isStart:!1}))}f.sort((a,d)=>a.pos!==d.pos?a.pos-d.pos:a.type==="end"?-1:1);let h=0,u=null;for(let a of f){let d=a.pos;h!==0&&d!==u&&s.push({offset:u,count:d-u}),h+=a.isStart?1:-1,u=d}return s}var ct=A(()=>{N()});function Ru(n,e){let t=n[n.length-1],i=t.offset+t.count>2**16,o=n.reduce((f,h)=>f+h.count,0),s=i?4:2,r=e?new SharedArrayBuffer(o*s):new ArrayBuffer(o*s),l=i?new Uint32Array(r):new Uint16Array(r),c=0;for(let f=0;f<n.length;f++){let{offset:h,count:u}=n[f];for(let a=0;a<u;a++)l[c+a]=h+a;c+=u}return l}var tr,Uo=A(()=>{N();Gi();Yn();ct();Oo();tr=class extends er{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(e){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(e){}constructor(e,t={}){if(e.isBufferGeometry){if(e.index&&e.index.isInterleavedBufferAttribute)throw new Error("BVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("BVH: Only BufferGeometries are supported.");if(t.useSharedArrayBuffer&&!jn())throw new Error("BVH: SharedArrayBuffer is not available.");super(),this.geometry=e,this.resolvePrimitiveIndex=t.indirect?i=>this._indirectBuffer[i]:i=>i,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,t={...Wi,...t},t[si]||this.init(t)}init(e){let{geometry:t,primitiveStride:i}=this;if(e.indirect){let o=zo(t,e.range,i),s=Ru(o,e.useSharedArrayBuffer);this._indirectBuffer=s}else Xn(t,e);super.init(e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new ve))}getRootRanges(e){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:zo(this.geometry,e,this.primitiveStride)}raycastObject3D(){throw new Error("BVH: raycastObject3D() not implemented")}}});var Ee,ko=A(()=>{N();Ee=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(e,t){let i=1/0,o=-1/0;for(let s=0,r=e.length;s<r;s++){let c=e[s][t];i=c<i?c:i,o=c>o?c:o}this.min=i,this.max=o}setFromPoints(e,t){let i=1/0,o=-1/0;for(let s=0,r=t.length;s<r;s++){let l=t[s],c=e.dot(l);i=c<i?c:i,o=c>o?c:o}this.min=i,this.max=o}isSeparated(e){return this.min>e.max||e.min>this.max}};Ee.prototype.setFromBox=(function(){let n=new D;return function(t,i){let o=i.min,s=i.max,r=1/0,l=-1/0;for(let c=0;c<=1;c++)for(let f=0;f<=1;f++)for(let h=0;h<=1;h++){n.x=o.x*c+s.x*(1-c),n.y=o.y*f+s.y*(1-f),n.z=o.z*h+s.z*(1-h);let u=t.dot(n);r=Math.min(u,r),l=Math.max(u,l)}this.min=r,this.max=l}})()});var Eu,ci,$n,Vo=A(()=>{N();Eu=(function(){let n=new D,e=new D,t=new D;return function(o,s,r){let l=o.start,c=n,f=s.start,h=e;t.subVectors(l,f),n.subVectors(o.end,o.start),e.subVectors(s.end,s.start);let u=t.dot(h),a=h.dot(c),d=h.dot(h),g=t.dot(c),m=c.dot(c)*d-a*a,b,p;m!==0?b=(u*a-g*d)/m:b=0,p=(u+b*a)/d,r.x=b,r.y=p}})(),ci=(function(){let n=new L,e=new D,t=new D;return function(o,s,r,l){Eu(o,s,n);let c=n.x,f=n.y;if(c>=0&&c<=1&&f>=0&&f<=1){o.at(c,r),s.at(f,l);return}else if(c>=0&&c<=1){f<0?s.at(0,l):s.at(1,l),o.closestPointToPoint(l,!0,r);return}else if(f>=0&&f<=1){c<0?o.at(0,r):o.at(1,r),s.closestPointToPoint(r,!0,l);return}else{let h;c<0?h=o.start:h=o.end;let u;f<0?u=s.start:u=s.end;let a=e,d=t;if(o.closestPointToPoint(u,!0,e),s.closestPointToPoint(h,!0,t),a.distanceToSquared(u)<=d.distanceToSquared(h)){r.copy(a),l.copy(u);return}else{r.copy(h),l.copy(d);return}}}})(),$n=(function(){let n=new D,e=new D,t=new Ci,i=new Ce;return function(s,r){let{radius:l,center:c}=s,{a:f,b:h,c:u}=r;if(i.start=f,i.end=h,i.closestPointToPoint(c,!0,n).distanceTo(c)<=l||(i.start=f,i.end=u,i.closestPointToPoint(c,!0,n).distanceTo(c)<=l)||(i.start=h,i.end=u,i.closestPointToPoint(c,!0,n).distanceTo(c)<=l))return!0;let y=r.getPlane(t);if(Math.abs(y.distanceToPoint(c))<=l){let b=y.projectPoint(c,e);if(r.containsPoint(b))return!0}return!1}})()});function Fe(n){return Math.abs(n)<qe}var Cu,qe,Qn,ge,Ct=A(()=>{N();ko();Vo();Cu=["x","y","z"],qe=1e-15,Qn=qe*qe;ge=class extends Xe{constructor(...e){super(...e),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new D),this.satBounds=new Array(4).fill().map(()=>new Ee),this.points=[this.a,this.b,this.c],this.plane=new Ci,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new Ce,this.needsUpdate=!0}intersectsSphere(e){return $n(e,this)}update(){let e=this.a,t=this.b,i=this.c,o=this.points,s=this.satAxes,r=this.satBounds,l=s[0],c=r[0];this.getNormal(l),c.setFromPoints(l,o);let f=s[1],h=r[1];f.subVectors(e,t),h.setFromPoints(f,o);let u=s[2],a=r[2];u.subVectors(t,i),a.setFromPoints(u,o);let d=s[3],g=r[3];d.subVectors(i,e),g.setFromPoints(d,o);let y=f.length(),m=u.length(),b=d.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,y<qe?m<qe||b<qe?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(i)):m<qe?b<qe?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(e)):b<qe&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(i),this.degenerateSegment.end.copy(t)),this.plane.setFromNormalAndCoplanarPoint(l,e),this.needsUpdate=!1}};ge.prototype.closestPointToSegment=(function(){let n=new D,e=new D,t=new Ce;return function(o,s=null,r=null){this.needsUpdate&&this.update();let{start:l,end:c}=o,f=this.points,h,u=1/0,a=this.plane.distanceToPoint(l),d=this.plane.distanceToPoint(c);if(a*d<0&&this.plane.intersectLine(o,n)!==null&&this.containsPoint(n))return s&&s.copy(n),r&&r.copy(n),0;for(let g=0;g<3;g++){let y=(g+1)%3;t.start.copy(f[g]),t.end.copy(f[y]),ci(t,o,n,e),h=n.distanceToSquared(e),h<u&&(u=h,s&&s.copy(n),r&&r.copy(e))}return this.closestPointToPoint(l,n),h=l.distanceToSquared(n),h<u&&(u=h,s&&s.copy(n),r&&r.copy(l)),this.closestPointToPoint(c,n),h=c.distanceToSquared(n),h<u&&(u=h,s&&s.copy(n),r&&r.copy(c)),Math.sqrt(u)}})();ge.prototype.intersectsTriangle=(function(){let n=new ge,e=new Ee,t=new Ee,i=new D,o=new D,s=new D,r=new D,l=new Ce,c=new Ce,f=new D,h=new L,u=new L;function a(v,x,T,R){let P=i;!v.isDegenerateIntoPoint&&!v.isDegenerateIntoSegment?P.copy(v.plane.normal):P.copy(x.plane.normal);let _=v.satBounds,M=v.satAxes;for(let w=1;w<4;w++){let E=_[w],C=M[w];if(e.setFromPoints(C,x.points),E.isSeparated(e)||(r.copy(P).cross(C),e.setFromPoints(r,v.points),t.setFromPoints(r,x.points),e.isSeparated(t)))return!1}let S=x.satBounds,I=x.satAxes;for(let w=1;w<4;w++){let E=S[w],C=I[w];if(e.setFromPoints(C,v.points),E.isSeparated(e)||(r.crossVectors(P,C),e.setFromPoints(r,v.points),t.setFromPoints(r,x.points),e.isSeparated(t)))return!1}return T&&(R||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),T.start.set(0,0,0),T.end.set(0,0,0)),!0}function d(v,x,T,R,P,_,M,S,I,w,E){let C=M/(M-S);w.x=R+(P-R)*C,E.start.subVectors(x,v).multiplyScalar(C).add(v),C=M/(M-I),w.y=R+(_-R)*C,E.end.subVectors(T,v).multiplyScalar(C).add(v)}function g(v,x,T,R,P,_,M,S,I,w,E){if(P>0)d(v.c,v.a,v.b,R,x,T,I,M,S,w,E);else if(_>0)d(v.b,v.a,v.c,T,x,R,S,M,I,w,E);else if(S*I>0||M!=0)d(v.a,v.b,v.c,x,T,R,M,S,I,w,E);else if(S!=0)d(v.b,v.a,v.c,T,x,R,S,M,I,w,E);else if(I!=0)d(v.c,v.a,v.b,R,x,T,I,M,S,w,E);else return!0;return!1}function y(v,x,T,R){let P=x.degenerateSegment,_=v.plane.distanceToPoint(P.start),M=v.plane.distanceToPoint(P.end);return Fe(_)?Fe(M)?a(v,x,T,R):(T&&(T.start.copy(P.start),T.end.copy(P.start)),v.containsPoint(P.start)):Fe(M)?(T&&(T.start.copy(P.end),T.end.copy(P.end)),v.containsPoint(P.end)):v.plane.intersectLine(P,i)!=null?(T&&(T.start.copy(i),T.end.copy(i)),v.containsPoint(i)):!1}function m(v,x,T){let R=x.a;return Fe(v.plane.distanceToPoint(R))&&v.containsPoint(R)?(T&&(T.start.copy(R),T.end.copy(R)),!0):!1}function b(v,x,T){let R=v.degenerateSegment,P=x.a;return R.closestPointToPoint(P,!0,i),P.distanceToSquared(i)<Qn?(T&&(T.start.copy(P),T.end.copy(P)),!0):!1}function p(v,x,T,R){if(v.isDegenerateIntoSegment)if(x.isDegenerateIntoSegment){let P=v.degenerateSegment,_=x.degenerateSegment,M=o,S=s;P.delta(M),_.delta(S);let I=i.subVectors(_.start,P.start),w=M.x*S.y-M.y*S.x;if(Fe(w))return!1;let E=(I.x*S.y-I.y*S.x)/w,C=-(M.x*I.y-M.y*I.x)/w;if(E<0||E>1||C<0||C>1)return!1;let F=P.start.z+M.z*E,B=_.start.z+S.z*C;return Fe(F-B)?(T&&(T.start.copy(P.start).addScaledVector(M,E),T.end.copy(P.start).addScaledVector(M,E)),!0):!1}else return x.isDegenerateIntoPoint?b(v,x,T):y(x,v,T,R);else{if(v.isDegenerateIntoPoint)return x.isDegenerateIntoPoint?x.a.distanceToSquared(v.a)<Qn?(T&&(T.start.copy(v.a),T.end.copy(v.a)),!0):!1:x.isDegenerateIntoSegment?b(x,v,T):m(x,v,T);if(x.isDegenerateIntoPoint)return m(v,x,T);if(x.isDegenerateIntoSegment)return y(v,x,T,R)}}return function(x,T=null,R=!1){this.needsUpdate&&this.update(),x.isExtendedTriangle?x.needsUpdate&&x.update():(n.copy(x),n.update(),x=n);let P=p(this,x,T,R);if(P!==void 0)return P;let _=this.plane,M=x.plane,S=M.distanceToPoint(this.a),I=M.distanceToPoint(this.b),w=M.distanceToPoint(this.c);Fe(S)&&(S=0),Fe(I)&&(I=0),Fe(w)&&(w=0);let E=S*I,C=S*w;if(E>0&&C>0)return!1;let F=_.distanceToPoint(x.a),B=_.distanceToPoint(x.b),ee=_.distanceToPoint(x.c);Fe(F)&&(F=0),Fe(B)&&(B=0),Fe(ee)&&(ee=0);let le=F*B,V=F*ee;if(le>0&&V>0)return!1;o.copy(_.normal),s.copy(M.normal);let Z=o.cross(s),O=0,k=Math.abs(Z.x),J=Math.abs(Z.y);J>k&&(k=J,O=1),Math.abs(Z.z)>k&&(O=2);let fe=Cu[O],je=this.a[fe],Se=this.b[fe],Me=this.c[fe],Le=x.a[fe],ze=x.b[fe],Ti=x.c[fe];if(g(this,je,Se,Me,E,C,S,I,w,h,l))return a(this,x,T,R);if(g(x,Le,ze,Ti,le,V,F,B,ee,u,c))return a(this,x,T,R);if(h.y<h.x){let st=h.y;h.y=h.x,h.x=st,f.copy(l.start),l.start.copy(l.end),l.end.copy(f)}if(u.y<u.x){let st=u.y;u.y=u.x,u.x=st,f.copy(c.start),c.start.copy(c.end),c.end.copy(f)}return h.y<u.x||u.y<h.x?!1:(T&&(u.x>h.x?T.start.copy(c.start):T.start.copy(l.start),u.y<h.y?T.end.copy(c.end):T.end.copy(l.end)),!0)}})();ge.prototype.distanceToPoint=(function(){let n=new D;return function(t){return this.closestPointToPoint(t,n),t.distanceTo(n)}})();ge.prototype.distanceToTriangle=(function(){let n=new D,e=new D,t=["a","b","c"],i=new Ce,o=new Ce;return function(r,l=null,c=null){let f=l||c?i:null;if(this.intersectsTriangle(r,f,!0))return(l||c)&&(l&&f.getCenter(l),c&&f.getCenter(c)),0;let h=1/0;for(let u=0;u<3;u++){let a,d=t[u],g=r[d];this.closestPointToPoint(g,n),a=g.distanceToSquared(n),a<h&&(h=a,l&&l.copy(n),c&&c.copy(g));let y=this[d];r.closestPointToPoint(y,n),a=y.distanceToSquared(n),a<h&&(h=a,l&&l.copy(y),c&&c.copy(n))}for(let u=0;u<3;u++){let a=t[u],d=t[(u+1)%3];i.set(this[a],this[d]);for(let g=0;g<3;g++){let y=t[g],m=t[(g+1)%3];o.set(r[y],r[m]),ci(i,o,n,e);let b=n.distanceToSquared(e);b<h&&(h=b,l&&l.copy(n),c&&c.copy(e))}}return Math.sqrt(h)}})()});var se,ut=A(()=>{N();ko();Ct();Vo();se=class{constructor(e,t,i){this.isOrientedBox=!0,this.min=new D,this.max=new D,this.matrix=new G,this.invMatrix=new G,this.points=new Array(8).fill().map(()=>new D),this.satAxes=new Array(3).fill().map(()=>new D),this.satBounds=new Array(3).fill().map(()=>new Ee),this.alignedSatBounds=new Array(3).fill().map(()=>new Ee),this.needsUpdate=!1,e&&this.min.copy(e),t&&this.max.copy(t),i&&this.matrix.copy(i)}set(e,t,i){this.min.copy(e),this.max.copy(t),this.matrix.copy(i),this.needsUpdate=!0}copy(e){this.min.copy(e.min),this.max.copy(e.max),this.matrix.copy(e.matrix),this.needsUpdate=!0}};se.prototype.update=(function(){return function(){let e=this.matrix,t=this.min,i=this.max,o=this.points;for(let f=0;f<=1;f++)for(let h=0;h<=1;h++)for(let u=0;u<=1;u++){let a=1*f|2*h|4*u,d=o[a];d.x=f?i.x:t.x,d.y=h?i.y:t.y,d.z=u?i.z:t.z,d.applyMatrix4(e)}let s=this.satBounds,r=this.satAxes,l=o[0];for(let f=0;f<3;f++){let h=r[f],u=s[f],a=1<<f,d=o[a];h.subVectors(l,d),u.setFromPoints(h,o)}let c=this.alignedSatBounds;c[0].setFromPointsField(o,"x"),c[1].setFromPointsField(o,"y"),c[2].setFromPointsField(o,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();se.prototype.intersectsBox=(function(){let n=new Ee;return function(t){this.needsUpdate&&this.update();let i=t.min,o=t.max,s=this.satBounds,r=this.satAxes,l=this.alignedSatBounds;if(n.min=i.x,n.max=o.x,l[0].isSeparated(n)||(n.min=i.y,n.max=o.y,l[1].isSeparated(n))||(n.min=i.z,n.max=o.z,l[2].isSeparated(n)))return!1;for(let c=0;c<3;c++){let f=r[c],h=s[c];if(n.setFromBox(f,t),h.isSeparated(n))return!1}return!0}})();se.prototype.intersectsTriangle=(function(){let n=new ge,e=new Array(3),t=new Ee,i=new Ee,o=new D;return function(r){this.needsUpdate&&this.update(),r.isExtendedTriangle?r.needsUpdate&&r.update():(n.copy(r),n.update(),r=n);let l=this.satBounds,c=this.satAxes;e[0]=r.a,e[1]=r.b,e[2]=r.c;for(let a=0;a<3;a++){let d=l[a],g=c[a];if(t.setFromPoints(g,e),d.isSeparated(t))return!1}let f=r.satBounds,h=r.satAxes,u=this.points;for(let a=0;a<3;a++){let d=f[a],g=h[a];if(t.setFromPoints(g,u),d.isSeparated(t))return!1}for(let a=0;a<3;a++){let d=c[a];for(let g=0;g<4;g++){let y=h[g];if(o.crossVectors(d,y),t.setFromPoints(o,e),i.setFromPoints(o,u),t.isSeparated(i))return!1}}return!0}})();se.prototype.closestPointToPoint=(function(){return function(e,t){return this.needsUpdate&&this.update(),t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),t}})();se.prototype.distanceToPoint=(function(){let n=new D;return function(t){return this.closestPointToPoint(t,n),t.distanceTo(n)}})();se.prototype.distanceToBox=(function(){let n=["x","y","z"],e=new Array(12).fill().map(()=>new Ce),t=new Array(12).fill().map(()=>new Ce),i=new D,o=new D;return function(r,l=0,c=null,f=null){if(this.needsUpdate&&this.update(),this.intersectsBox(r))return(c||f)&&(r.getCenter(o),this.closestPointToPoint(o,i),r.clampPoint(i,o),c&&c.copy(i),f&&f.copy(o)),0;let h=l*l,u=r.min,a=r.max,d=this.points,g=1/0;for(let m=0;m<8;m++){let b=d[m];o.copy(b).clamp(u,a);let p=b.distanceToSquared(o);if(p<g&&(g=p,c&&c.copy(b),f&&f.copy(o),p<h))return Math.sqrt(p)}let y=0;for(let m=0;m<3;m++)for(let b=0;b<=1;b++)for(let p=0;p<=1;p++){let v=(m+1)%3,x=(m+2)%3,T=b<<v|p<<x,R=1<<m|b<<v|p<<x,P=d[T],_=d[R];e[y].set(P,_);let S=n[m],I=n[v],w=n[x],E=t[y],C=E.start,F=E.end;C[S]=u[S],C[I]=b?u[I]:a[I],C[w]=p?u[w]:a[w],F[S]=a[S],F[I]=b?u[I]:a[I],F[w]=p?u[w]:a[w],y++}for(let m=0;m<=1;m++)for(let b=0;b<=1;b++)for(let p=0;p<=1;p++){o.x=m?a.x:u.x,o.y=b?a.y:u.y,o.z=p?a.z:u.z,this.closestPointToPoint(o,i);let v=o.distanceToSquared(i);if(v<g&&(g=v,c&&c.copy(i),f&&f.copy(o),v<h))return Math.sqrt(v)}for(let m=0;m<12;m++){let b=e[m];for(let p=0;p<12;p++){let v=t[p];ci(b,v,i,o);let x=i.distanceToSquared(o);if(x<g&&(g=x,c&&c.copy(i),f&&f.copy(o),x<h))return Math.sqrt(x)}}return Math.sqrt(g)}})()});var Ho,_e,ir=A(()=>{Ct();$i();Ho=class extends Ke{constructor(){super(()=>new ge)}},_e=new Ho});function Zn(n,e,t={},i=0,o=1/0){let s=i*i,r=o*o,l=1/0,c=null;if(n.shapecast({boundsTraverseOrder:h=>(ui.copy(e).clamp(h.min,h.max),ui.distanceToSquared(e)),intersectsBounds:(h,u,a)=>a<l&&a<r,intersectsTriangle:(h,u)=>{h.closestPointToPoint(e,ui);let a=e.distanceToSquared(ui);return a<l&&(Wo.copy(ui),l=a,c=u),a<s}}),l===1/0)return null;let f=Math.sqrt(l);return t.point?t.point.copy(Wo):t.point=Wo.clone(),t.distance=f,t.faceIndex=c,t}var ui,Wo,Kn=A(()=>{N();ui=new D,Wo=new D});function Fu(n,e,t,i,o,s,r,l){let c;if(s===wi?c=n.intersectTriangle(i,t,e,!0,o):c=n.intersectTriangle(e,t,i,s!==_i,o),c===null)return null;let f=n.origin.distanceTo(o);return f<r||f>l?null:{distance:f,point:o.clone()}}function ia(n,e,t,i,o,s,r,l,c,f,h){ft.fromBufferAttribute(e,s),ht.fromBufferAttribute(e,r),mt.fromBufferAttribute(e,l);let u=Fu(n,ft,ht,mt,fi,c,f,h);if(u){if(i){or.fromBufferAttribute(i,s),sr.fromBufferAttribute(i,r),nr.fromBufferAttribute(i,l),u.uv=new L;let d=Xe.getInterpolation(fi,ft,ht,mt,or,sr,nr,u.uv);rr||(u.uv=d)}if(o){or.fromBufferAttribute(o,s),sr.fromBufferAttribute(o,r),nr.fromBufferAttribute(o,l),u.uv1=new L;let d=Xe.getInterpolation(fi,ft,ht,mt,or,sr,nr,u.uv1);rr||(u.uv1=d),Du&&(u.uv2=u.uv1)}if(t){Jn.fromBufferAttribute(t,s),ea.fromBufferAttribute(t,r),ta.fromBufferAttribute(t,l),u.normal=new D;let d=Xe.getInterpolation(fi,ft,ht,mt,Jn,ea,ta,u.normal);u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1),rr||(u.normal=d)}let a={a:s,b:r,c:l,normal:new D,materialIndex:0};if(Xe.getNormal(ft,ht,mt,a.normal),u.face=a,u.faceIndex=s,rr){let d=new D;Xe.getBarycoord(fi,ft,ht,mt,d),u.barycoord=d}}return u}function ra(n){return n&&n.isMaterial?n.side:n}function Dt(n,e,t,i,o,s,r){let l=i*3,c=l+0,f=l+1,h=l+2,{index:u,groups:a}=n;n.index&&(c=u.getX(c),f=u.getX(f),h=u.getX(h));let{position:d,normal:g,uv:y,uv1:m}=n.attributes;if(Array.isArray(e)){let b=i*3;for(let p=0,v=a.length;p<v;p++){let{start:x,count:T,materialIndex:R}=a[p];if(b>=x&&b<x+T){let P=ra(e[R]),_=ia(t,d,g,y,m,c,f,h,P,s,r);if(_)if(_.faceIndex=i,_.face.materialIndex=R,o)o.push(_);else return _}}}else{let b=ra(e),p=ia(t,d,g,y,m,c,f,h,b,s,r);if(p)if(p.faceIndex=i,p.face.materialIndex=0,o)o.push(p);else return p}return null}var rr,Du,ft,ht,mt,or,sr,nr,Jn,ea,ta,fi,Go=A(()=>{N();rr=parseInt("187")>=169,Du=parseInt("187")<=161,ft=new D,ht=new D,mt=new D,or=new L,sr=new L,nr=new L,Jn=new D,ea=new D,ta=new D,fi=new D});function ie(n,e,t,i){let o=n.a,s=n.b,r=n.c,l=e,c=e+1,f=e+2;t&&(l=t.getX(l),c=t.getX(c),f=t.getX(f)),o.x=i.getX(l),o.y=i.getY(l),o.z=i.getZ(l),s.x=i.getX(c),s.y=i.getY(c),s.z=i.getZ(c),r.x=i.getX(f),r.y=i.getY(f),r.z=i.getZ(f)}var it=A(()=>{});function oa(n,e,t,i,o,s,r,l){let{geometry:c,_indirectBuffer:f}=n;for(let h=i,u=i+o;h<u;h++)Dt(c,e,t,h,s,r,l)}function sa(n,e,t,i,o,s,r){let{geometry:l,_indirectBuffer:c}=n,f=1/0,h=null;for(let u=i,a=i+o;u<a;u++){let d;d=Dt(l,e,t,u,null,s,r),d&&d.distance<f&&(h=d,f=d.distance)}return h}function na(n,e,t,i,o,s,r){let{geometry:l}=t,{index:c}=l,f=l.attributes.position;for(let h=n,u=e+n;h<u;h++){let a;if(a=h,ie(r,a*3,c,f),r.needsUpdate=!0,i(r,a,o,s))return!0}return!1}var ar=A(()=>{Go();it()});function aa(n,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=n.geometry,i=t.index?t.index.array:null,o=t.attributes.position,s,r,l,c,f=0,h=n._roots;for(let a=0,d=h.length;a<d;a++)s=h[a],r=new Uint32Array(s),l=new Uint16Array(s),c=new Float32Array(s),u(0,f),f+=s.byteLength;function u(a,d,g=!1){let y=a*2;if(U(y,l)){let m=q(a,r),b=$(y,l),p=1/0,v=1/0,x=1/0,T=-1/0,R=-1/0,P=-1/0;for(let _=3*m,M=3*(m+b);_<M;_++){let S=i[_],I=o.getX(S),w=o.getY(S),E=o.getZ(S);I<p&&(p=I),I>T&&(T=I),w<v&&(v=w),w>R&&(R=w),E<x&&(x=E),E>P&&(P=E)}return c[a+0]!==p||c[a+1]!==v||c[a+2]!==x||c[a+3]!==T||c[a+4]!==R||c[a+5]!==P?(c[a+0]=p,c[a+1]=v,c[a+2]=x,c[a+3]=T,c[a+4]=R,c[a+5]=P,!0):!1}else{let m=j(a),b=Y(a,r),p=g,v=!1,x=!1;if(e){if(!p){let S=m/8+d/32,I=b/8+d/32;v=e.has(S),x=e.has(I),p=!v&&!x}}else v=!0,x=!0;let T=p||v,R=p||x,P=!1;T&&(P=u(m,d,p));let _=!1;R&&(_=u(b,d,p));let M=P||_;if(M)for(let S=0;S<3;S++){let I=m+S,w=b+S,E=c[I],C=c[I+3],F=c[w],B=c[w+3];c[a+S]=E<F?E:F,c[a+S+3]=C>B?C:B}return M}}}var la=A(()=>{Te()});function xe(n,e,t,i,o){let s,r,l,c,f,h,u=1/t.direction.x,a=1/t.direction.y,d=1/t.direction.z,g=t.origin.x,y=t.origin.y,m=t.origin.z,b=e[n],p=e[n+3],v=e[n+1],x=e[n+3+1],T=e[n+2],R=e[n+3+2];return u>=0?(s=(b-g)*u,r=(p-g)*u):(s=(p-g)*u,r=(b-g)*u),a>=0?(l=(v-y)*a,c=(x-y)*a):(l=(x-y)*a,c=(v-y)*a),s>c||l>r||((l>s||isNaN(s))&&(s=l),(c<r||isNaN(r))&&(r=c),d>=0?(f=(T-m)*d,h=(R-m)*d):(f=(R-m)*d,h=(T-m)*d),s>h||f>r)?!1:((f>s||s!==s)&&(s=f),(h<r||r!==r)&&(r=h),s<=o&&r>=i)}var hi=A(()=>{});function ca(n,e,t,i,o,s,r,l){let{geometry:c,_indirectBuffer:f}=n;for(let h=i,u=i+o;h<u;h++){let a=f?f[h]:h;Dt(c,e,t,a,s,r,l)}}function ua(n,e,t,i,o,s,r){let{geometry:l,_indirectBuffer:c}=n,f=1/0,h=null;for(let u=i,a=i+o;u<a;u++){let d;d=Dt(l,e,t,c?c[u]:u,null,s,r),d&&d.distance<f&&(h=d,f=d.distance)}return h}function fa(n,e,t,i,o,s,r){let{geometry:l}=t,{index:c}=l,f=l.attributes.position;for(let h=n,u=e+n;h<u;h++){let a;if(a=t.resolveTriangleIndex(h),ie(r,a*3,c,f),r.needsUpdate=!0,i(r,a,o,s))return!0}return!1}var lr=A(()=>{Go();it()});function ha(n,e,t,i,o,s,r){z.setBuffer(n._roots[e]),xe(0,z.float32Array,i,s,r)&&qo(0,n,t,i,o,s,r),z.clearBuffer()}function qo(n,e,t,i,o,s,r){let{float32Array:l,uint16Array:c,uint32Array:f}=z,h=n*2;if(U(h,c)){let a=q(n,f),d=$(h,c);oa(e,t,i,a,d,o,s,r)}else{let a=j(n);xe(a,l,i,s,r)&&qo(a,e,t,i,o,s,r);let d=Y(n,f);xe(d,l,i,s,r)&&qo(d,e,t,i,o,s,r)}}var ma=A(()=>{hi();Te();Ge();ar()});function da(n,e,t,i,o,s){z.setBuffer(n._roots[e]);let r=null;return xe(0,z.float32Array,i,o,s)&&(r=jo(0,n,t,i,o,s)),z.clearBuffer(),r}function jo(n,e,t,i,o,s){let{float32Array:r,uint16Array:l,uint32Array:c}=z,f=n*2;if(U(f,l)){let u=q(n,c),a=$(f,l);return sa(e,t,i,u,a,o,s)}else{let u=Qe(n,c),a=Bu[u],g=i.direction[a]>=0,y,m;g?(y=j(n),m=Y(n,c)):(y=Y(n,c),m=j(n));let p=xe(y,r,i,o,s)?jo(y,e,t,i,o,s):null;if(p){let T=p.point[a];if(g?T<=r[m+u]:T>=r[m+u+3])return p}let x=xe(m,r,i,o,s)?jo(m,e,t,i,o,s):null;return p&&x?p.distance<=x.distance?p:x:p||x||null}}var Bu,pa=A(()=>{Te();Ge();hi();ar();Bu=["x","y","z"]});function va(n,e,t,i){z.setBuffer(n._roots[e]);let o=Yo(0,n,t,i);return z.clearBuffer(),o}function Yo(n,e,t,i,o=null){let{float32Array:s,uint16Array:r,uint32Array:l}=z,c=n*2;if(o===null&&(t.boundingBox||t.computeBoundingBox(),ga.set(t.boundingBox.min,t.boundingBox.max,i),o=ga),U(c,r)){let h=e.geometry,u=h.index,a=h.attributes.position,d=t.index,g=t.attributes.position,y=q(n,l),m=$(c,r);if(mi.copy(i).invert(),t.boundsTree)return K(n,s,ur),ur.matrix.copy(mi),ur.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:p=>ur.intersectsBox(p),intersectsTriangle:p=>{p.a.applyMatrix4(i),p.b.applyMatrix4(i),p.c.applyMatrix4(i),p.needsUpdate=!0;for(let v=y*3,x=(m+y)*3;v<x;v+=3)if(ie(Bt,v,u,a),Bt.needsUpdate=!0,p.intersectsTriangle(Bt))return!0;return!1}});{let b=tt(t);for(let p=y*3,v=(m+y)*3;p<v;p+=3){ie(Ft,p,u,a),Ft.a.applyMatrix4(mi),Ft.b.applyMatrix4(mi),Ft.c.applyMatrix4(mi),Ft.needsUpdate=!0;for(let x=0,T=b*3;x<T;x+=3)if(ie(Bt,x,d,g),Bt.needsUpdate=!0,Ft.intersectsTriangle(Bt))return!0}}}else{let h=j(n),u=Y(n,l);return K(h,s,cr),!!(o.intersectsBox(cr)&&Yo(h,e,t,i,o)||(K(u,s,cr),o.intersectsBox(cr)&&Yo(u,e,t,i,o)))}}var cr,Ft,Bt,mi,ga,ur,xa=A(()=>{N();ut();Ct();it();$e();Te();Ge();ct();cr=new ve,Ft=new ge,Bt=new ge,mi=new G,ga=new se,ur=new se});function ya(n,e,t,i={},o={},s=0,r=1/0){e.boundingBox||e.computeBoundingBox(),Xo.set(e.boundingBox.min,e.boundingBox.max,t),Xo.needsUpdate=!0;let l=n.geometry,c=l.attributes.position,f=l.index,h=e.attributes.position,u=e.index,a=_e.getPrimitive(),d=_e.getPrimitive(),g=Nu,y=Ou,m=null,b=null;o&&(m=Lu,b=zu);let p=1/0,v=null,x=null;return fr.copy(t).invert(),di.matrix.copy(fr),n.shapecast({boundsTraverseOrder:T=>Xo.distanceToBox(T),intersectsBounds:(T,R,P)=>P<p&&P<r?(R&&(di.min.copy(T.min),di.max.copy(T.max),di.needsUpdate=!0),!0):!1,intersectsRange:(T,R)=>{if(e.boundsTree)return e.boundsTree.shapecast({boundsTraverseOrder:_=>di.distanceToBox(_),intersectsBounds:(_,M,S)=>S<p&&S<r,intersectsRange:(_,M)=>{for(let S=_,I=_+M;S<I;S++){ie(d,3*S,u,h),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let w=T,E=T+R;w<E;w++){ie(a,3*w,f,c),a.needsUpdate=!0;let C=a.distanceToTriangle(d,g,m);if(C<p&&(y.copy(g),b&&b.copy(m),p=C,v=w,x=S),C<s)return!0}}}});{let P=tt(e);for(let _=0,M=P;_<M;_++){ie(d,3*_,u,h),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let S=T,I=T+R;S<I;S++){ie(a,3*S,f,c),a.needsUpdate=!0;let w=a.distanceToTriangle(d,g,m);if(w<p&&(y.copy(g),b&&b.copy(m),p=w,v=S,x=_),w<s)return!0}}}}}),_e.releasePrimitive(a),_e.releasePrimitive(d),p===1/0?null:(i.point?i.point.copy(y):i.point=y.clone(),i.distance=p,i.faceIndex=v,o&&(o.point?o.point.copy(b):o.point=b.clone(),o.point.applyMatrix4(fr),y.applyMatrix4(fr),o.distance=y.sub(o.point).length(),o.faceIndex=x),i)}var fr,Xo,di,Nu,Ou,Lu,zu,ba=A(()=>{N();ut();it();ct();ir();fr=new G,Xo=new se,di=new se,Nu=new D,Ou=new D,Lu=new D,zu=new D});function Ta(n,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=n.geometry,i=t.index?t.index.array:null,o=t.attributes.position,s,r,l,c,f=0,h=n._roots;for(let a=0,d=h.length;a<d;a++)s=h[a],r=new Uint32Array(s),l=new Uint16Array(s),c=new Float32Array(s),u(0,f),f+=s.byteLength;function u(a,d,g=!1){let y=a*2;if(U(y,l)){let m=q(a,r),b=$(y,l),p=1/0,v=1/0,x=1/0,T=-1/0,R=-1/0,P=-1/0;for(let _=m,M=m+b;_<M;_++){let S=3*n.resolveTriangleIndex(_);for(let I=0;I<3;I++){let w=S+I;w=i?i[w]:w;let E=o.getX(w),C=o.getY(w),F=o.getZ(w);E<p&&(p=E),E>T&&(T=E),C<v&&(v=C),C>R&&(R=C),F<x&&(x=F),F>P&&(P=F)}}return c[a+0]!==p||c[a+1]!==v||c[a+2]!==x||c[a+3]!==T||c[a+4]!==R||c[a+5]!==P?(c[a+0]=p,c[a+1]=v,c[a+2]=x,c[a+3]=T,c[a+4]=R,c[a+5]=P,!0):!1}else{let m=j(a),b=Y(a,r),p=g,v=!1,x=!1;if(e){if(!p){let S=m/8+d/32,I=b/8+d/32;v=e.has(S),x=e.has(I),p=!v&&!x}}else v=!0,x=!0;let T=p||v,R=p||x,P=!1;T&&(P=u(m,d,p));let _=!1;R&&(_=u(b,d,p));let M=P||_;if(M)for(let S=0;S<3;S++){let I=m+S,w=b+S,E=c[I],C=c[I+3],F=c[w],B=c[w+3];c[a+S]=E<F?E:F,c[a+S+3]=C>B?C:B}return M}}}var wa=A(()=>{Te()});function _a(n,e,t,i,o,s,r){z.setBuffer(n._roots[e]),xe(0,z.float32Array,i,s,r)&&$o(0,n,t,i,o,s,r),z.clearBuffer()}function $o(n,e,t,i,o,s,r){let{float32Array:l,uint16Array:c,uint32Array:f}=z,h=n*2;if(U(h,c)){let a=q(n,f),d=$(h,c);ca(e,t,i,a,d,o,s,r)}else{let a=j(n);xe(a,l,i,s,r)&&$o(a,e,t,i,o,s,r);let d=Y(n,f);xe(d,l,i,s,r)&&$o(d,e,t,i,o,s,r)}}var Sa=A(()=>{hi();Te();Ge();lr()});function Ma(n,e,t,i,o,s){z.setBuffer(n._roots[e]);let r=null;return xe(0,z.float32Array,i,o,s)&&(r=Qo(0,n,t,i,o,s)),z.clearBuffer(),r}function Qo(n,e,t,i,o,s){let{float32Array:r,uint16Array:l,uint32Array:c}=z,f=n*2;if(U(f,l)){let u=q(n,c),a=$(f,l);return ua(e,t,i,u,a,o,s)}else{let u=Qe(n,c),a=Uu[u],g=i.direction[a]>=0,y,m;g?(y=j(n),m=Y(n,c)):(y=Y(n,c),m=j(n));let p=xe(y,r,i,o,s)?Qo(y,e,t,i,o,s):null;if(p){let T=p.point[a];if(g?T<=r[m+u]:T>=r[m+u+3])return p}let x=xe(m,r,i,o,s)?Qo(m,e,t,i,o,s):null;return p&&x?p.distance<=x.distance?p:x:p||x||null}}var Uu,Aa=A(()=>{Te();Ge();hi();lr();Uu=["x","y","z"]});function Ia(n,e,t,i){z.setBuffer(n._roots[e]);let o=Zo(0,n,t,i);return z.clearBuffer(),o}function Zo(n,e,t,i,o=null){let{float32Array:s,uint16Array:r,uint32Array:l}=z,c=n*2;if(o===null&&(t.boundingBox||t.computeBoundingBox(),Pa.set(t.boundingBox.min,t.boundingBox.max,i),o=Pa),U(c,r)){let h=e.geometry,u=h.index,a=h.attributes.position,d=t.index,g=t.attributes.position,y=q(n,l),m=$(c,r);if(pi.copy(i).invert(),t.boundsTree)return K(n,s,mr),mr.matrix.copy(pi),mr.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:p=>mr.intersectsBox(p),intersectsTriangle:p=>{p.a.applyMatrix4(i),p.b.applyMatrix4(i),p.c.applyMatrix4(i),p.needsUpdate=!0;for(let v=y,x=m+y;v<x;v++)if(ie(Ot,3*e.resolveTriangleIndex(v),u,a),Ot.needsUpdate=!0,p.intersectsTriangle(Ot))return!0;return!1}});{let b=tt(t);for(let p=y,v=m+y;p<v;p++){let x=e.resolveTriangleIndex(p);ie(Nt,3*x,u,a),Nt.a.applyMatrix4(pi),Nt.b.applyMatrix4(pi),Nt.c.applyMatrix4(pi),Nt.needsUpdate=!0;for(let T=0,R=b*3;T<R;T+=3)if(ie(Ot,T,d,g),Ot.needsUpdate=!0,Nt.intersectsTriangle(Ot))return!0}}}else{let h=j(n),u=Y(n,l);return K(h,s,hr),!!(o.intersectsBox(hr)&&Zo(h,e,t,i,o)||(K(u,s,hr),o.intersectsBox(hr)&&Zo(u,e,t,i,o)))}}var hr,Nt,Ot,pi,Pa,mr,Ra=A(()=>{N();ut();Ct();it();$e();Te();Ge();ct();hr=new ve,Nt=new ge,Ot=new ge,pi=new G,Pa=new se,mr=new se});function Ea(n,e,t,i={},o={},s=0,r=1/0){e.boundingBox||e.computeBoundingBox(),Ko.set(e.boundingBox.min,e.boundingBox.max,t),Ko.needsUpdate=!0;let l=n.geometry,c=l.attributes.position,f=l.index,h=e.attributes.position,u=e.index,a=_e.getPrimitive(),d=_e.getPrimitive(),g=ku,y=Vu,m=null,b=null;o&&(m=Hu,b=Wu);let p=1/0,v=null,x=null;return dr.copy(t).invert(),gi.matrix.copy(dr),n.shapecast({boundsTraverseOrder:T=>Ko.distanceToBox(T),intersectsBounds:(T,R,P)=>P<p&&P<r?(R&&(gi.min.copy(T.min),gi.max.copy(T.max),gi.needsUpdate=!0),!0):!1,intersectsRange:(T,R)=>{if(e.boundsTree){let P=e.boundsTree;return P.shapecast({boundsTraverseOrder:_=>gi.distanceToBox(_),intersectsBounds:(_,M,S)=>S<p&&S<r,intersectsRange:(_,M)=>{for(let S=_,I=_+M;S<I;S++){let w=P.resolveTriangleIndex(S);ie(d,3*w,u,h),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let E=T,C=T+R;E<C;E++){let F=n.resolveTriangleIndex(E);ie(a,3*F,f,c),a.needsUpdate=!0;let B=a.distanceToTriangle(d,g,m);if(B<p&&(y.copy(g),b&&b.copy(m),p=B,v=E,x=S),B<s)return!0}}}})}else{let P=tt(e);for(let _=0,M=P;_<M;_++){ie(d,3*_,u,h),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let S=T,I=T+R;S<I;S++){let w=n.resolveTriangleIndex(S);ie(a,3*w,f,c),a.needsUpdate=!0;let E=a.distanceToTriangle(d,g,m);if(E<p&&(y.copy(g),b&&b.copy(m),p=E,v=S,x=_),E<s)return!0}}}}}),_e.releasePrimitive(a),_e.releasePrimitive(d),p===1/0?null:(i.point?i.point.copy(y):i.point=y.clone(),i.distance=p,i.faceIndex=v,o&&(o.point?o.point.copy(b):o.point=b.clone(),o.point.applyMatrix4(dr),y.applyMatrix4(dr),o.distance=y.sub(o.point).length(),o.faceIndex=x),i)}var dr,Ko,gi,ku,Vu,Hu,Wu,Ca=A(()=>{N();ut();it();ct();ir();dr=new G,Ko=new se,gi=new se,ku=new D,Vu=new D,Hu=new D,Wu=new D});function Jo(n,e,t){return n===null?null:(n.point.applyMatrix4(e.matrixWorld),n.distance=n.point.distanceTo(t.ray.origin),n.object=e,n)}var Da=A(()=>{});var pr,gr,Fa,Ba,Na,es,vr,Oa=A(()=>{N();Gi();ut();ir();Kn();Te();ar();la();ma();pa();xa();ba();lr();wa();Sa();Aa();Ra();Ca();it();Da();Uo();pr=new se,gr=new Zs,Fa=new D,Ba=new G,Na=new D,es=["getX","getY","getZ"],vr=class n extends tr{static serialize(e,t={}){t={cloneBuffers:!0,...t};let i=e.geometry,o=e._roots,s=e._indirectBuffer,r=i.getIndex(),l={version:1,roots:null,index:null,indirectBuffer:null};return t.cloneBuffers?(l.roots=o.map(c=>c.slice()),l.index=r?r.array.slice():null,l.indirectBuffer=s?s.slice():null):(l.roots=o,l.index=r?r.array:null,l.indirectBuffer=s),l}static deserialize(e,t,i={}){i={setIndex:!0,indirect:!!e.indirectBuffer,...i};let{index:o,roots:s,indirectBuffer:r}=e;e.version||(console.warn("MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data."),c(s));let l=new n(t,{...i,[si]:!0});if(l._roots=s,l._indirectBuffer=r||null,i.setIndex){let f=t.getIndex();if(f===null){let h=new ue(e.index,1,!1);t.setIndex(h)}else f.array!==o&&(f.array.set(o),f.needsUpdate=!0)}return l;function c(f){for(let h=0;h<f.length;h++){let u=f[h],a=new Uint32Array(u),d=new Uint16Array(u);for(let g=0,y=u.byteLength/32;g<y;g++){let m=8*g,b=2*m;U(b,d)||(a[m+6]=a[m+6]/8-g)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}shiftTriangleOffsets(e){return super.shiftPrimitiveOffsets(e)}writePrimitiveBounds(e,t,i){let o=this.geometry,s=this._indirectBuffer,r=o.attributes.position,l=o.index?o.index.array:null,f=(s?s[e]:e)*3,h=f+0,u=f+1,a=f+2;l&&(h=l[h],u=l[u],a=l[a]);for(let d=0;d<3;d++){let g=r[es[d]](h),y=r[es[d]](u),m=r[es[d]](a),b=g;y<b&&(b=y),m<b&&(b=m);let p=g;y>p&&(p=y),m>p&&(p=m),t[i+d]=b,t[i+d+3]=p}return t}computePrimitiveBounds(e,t,i){let o=this.geometry,s=this._indirectBuffer,r=o.attributes.position,l=o.index?o.index.array:null,c=r.normalized;if(e<0||t+e-i.offset>i.length/6)throw new Error("MeshBVH: compute triangle bounds range is invalid.");let f=r.array,h=r.offset||0,u=3;r.isInterleavedBufferAttribute&&(u=r.data.stride);let a=["getX","getY","getZ"],d=i.offset;for(let g=e,y=e+t;g<y;g++){let b=(s?s[g]:g)*3,p=(g-d)*6,v=b+0,x=b+1,T=b+2;l&&(v=l[v],x=l[x],T=l[T]),c||(v=v*u+h,x=x*u+h,T=T*u+h);for(let R=0;R<3;R++){let P,_,M;c?(P=r[a[R]](v),_=r[a[R]](x),M=r[a[R]](T)):(P=f[v+R],_=f[x+R],M=f[T+R]);let S=P;_<S&&(S=_),M<S&&(S=M);let I=P;_>I&&(I=_),M>I&&(I=M);let w=(I-S)/2,E=R*2;i[p+E+0]=S+w,i[p+E+1]=w+(Math.abs(S)+w)*_t}}return i}raycastObject3D(e,t,i=[]){let{material:o}=e;if(o===void 0)return;Ba.copy(e.matrixWorld).invert(),gr.copy(t.ray).applyMatrix4(Ba),Na.setFromMatrixScale(e.matrixWorld),Fa.copy(gr.direction).multiply(Na);let s=Fa.length(),r=t.near/s,l=t.far/s;if(t.firstHitOnly===!0){let c=this.raycastFirst(gr,o,r,l);c=Jo(c,e,t),c&&i.push(c)}else{let c=this.raycast(gr,o,r,l);for(let f=0,h=c.length;f<h;f++){let u=Jo(c[f],e,t);u&&i.push(u)}}return i}refit(e=null){return(this.indirect?Ta:aa)(this,e)}raycast(e,t=Zt,i=0,o=1/0){let s=this._roots,r=[],l=this.indirect?_a:ha;for(let c=0,f=s.length;c<f;c++)l(this,c,t,e,r,i,o);return r}raycastFirst(e,t=Zt,i=0,o=1/0){let s=this._roots,r=null,l=this.indirect?Ma:da;for(let c=0,f=s.length;c<f;c++){let h=l(this,c,t,e,i,o);h!=null&&(r==null||h.distance<r.distance)&&(r=h)}return r}intersectsGeometry(e,t){let i=!1,o=this._roots,s=this.indirect?Ia:va;for(let r=0,l=o.length;r<l&&(i=s(this,r,e,t),!i);r++);return i}shapecast(e){let t=_e.getPrimitive(),i=super.shapecast({...e,intersectsPrimitive:e.intersectsTriangle,scratchPrimitive:t,iterate:this.indirect?fa:na});return _e.releasePrimitive(t),i}bvhcast(e,t,i){let{intersectsRanges:o,intersectsTriangles:s}=i,r=_e.getPrimitive(),l=this.geometry.index,c=this.geometry.attributes.position,f=_e.getPrimitive(),h=e.geometry.index,u=e.geometry.attributes.position;if(s){if(!(e instanceof n))throw new Error('MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.');let a=(d,g,y,m,b,p,v,x)=>{for(let T=y,R=y+m;T<R;T++){let P=e.resolveTriangleIndex(T);ie(f,P*3,h,u),f.a.applyMatrix4(t),f.b.applyMatrix4(t),f.c.applyMatrix4(t),f.needsUpdate=!0;for(let _=d,M=d+g;_<M;_++){let S=this.resolveTriangleIndex(_);if(ie(r,S*3,l,c),r.needsUpdate=!0,s(r,f,S,P,b,p,v,x))return!0}}return!1};if(o){let d=o;o=function(g,y,m,b,p,v,x,T){return d(g,y,m,b,p,v,x,T)?!0:a(g,y,m,b,p,v,x,T)}}else o=a}return super.bvhcast(e,t,{intersectsRanges:o})}intersectsBox(e,t){return pr.set(e.min,e.max,t),pr.needsUpdate=!0,this.shapecast({intersectsBounds:i=>pr.intersectsBox(i),intersectsTriangle:i=>pr.intersectsTriangle(i)})}intersectsSphere(e){return this.shapecast({intersectsBounds:t=>e.intersectsBox(t),intersectsTriangle:t=>t.intersectsSphere(e)})}closestPointToGeometry(e,t,i={},o={},s=0,r=1/0){return(this.indirect?Ea:ya)(this,e,t,i,o,s,r)}closestPointToPoint(e,t={},i=0,o=1/0){return Zn(this,e,t,i,o)}}});var hp,La=A(()=>{hp=parseInt("187")>=188});var dp,za=A(()=>{dp=parseInt("187")>=188});var Ua=A(()=>{});var vp,xp,ka=A(()=>{vp=parseInt("187")>=169,xp=parseInt("187")<=161});var Va=A(()=>{});var _p,Sp,Ha=A(()=>{N();_p=parseInt("187")>=166,Sp={Mesh:bt.prototype.raycast,Line:Js.prototype.raycast,LineSegments:en.prototype.raycast,LineLoop:tn.prototype.raycast,Points:rn.prototype.raycast,BatchedMesh:Ks.prototype.raycast}});function Gu(n){switch(n){case 1:return"R";case 2:return"RG";case 3:return"RGBA";case 4:return"RGBA"}throw new Error}function qu(n){switch(n){case 1:return lt;case 2:return Ii;case 3:return W;case 4:return W}}function Wa(n){switch(n){case 1:return Vs;case 2:return Ri;case 3:return Ei;case 4:return Ei}}var xr,Lt,zt,ts=A(()=>{N();xr=class extends te{constructor(){super(),this.minFilter=H,this.magFilter=H,this.generateMipmaps=!1,this.overrideItemSize=null,this._forcedType=null}updateFrom(e){let t=this.overrideItemSize,i=e.itemSize,o=e.count;if(t!==null){if(i*o%t!==0)throw new Error("VertexAttributeTexture: overrideItemSize must divide evenly into buffer length.");e.itemSize=t,e.count=o*i/t}let s=e.itemSize,r=e.count,l=e.normalized,c=e.array.constructor,f=c.BYTES_PER_ELEMENT,h=this._forcedType,u=s;if(h===null)switch(c){case Float32Array:h=X;break;case Uint8Array:case Uint16Array:case Uint32Array:h=at;break;case Int8Array:case Int16Array:case Int32Array:h=Pi;break}let a,d,g,y,m=Gu(s);switch(h){case X:g=1,d=qu(s),l&&f===1?(y=c,m+="8",c===Uint8Array?a=nt:(a=So,m+="_SNORM")):(y=Float32Array,m+="32F",a=X);break;case Pi:m+=f*8+"I",g=l?Math.pow(2,c.BYTES_PER_ELEMENT*8-1):1,d=Wa(s),f===1?(y=Int8Array,a=So):f===2?(y=Int16Array,a=Ls):(y=Int32Array,a=Pi);break;case at:m+=f*8+"UI",g=l?Math.pow(2,c.BYTES_PER_ELEMENT*8-1):1,d=Wa(s),f===1?(y=Uint8Array,a=nt):f===2?(y=Uint16Array,a=zs):(y=Uint32Array,a=at);break}u===3&&(d===W||d===Ei)&&(u=4);let b=Math.ceil(Math.sqrt(r))||1,p=u*b*b,v=new y(p),x=e.normalized;e.normalized=!1;for(let T=0;T<r;T++){let R=u*T;v[R]=e.getX(T)/g,s>=2&&(v[R+1]=e.getY(T)/g),s>=3&&(v[R+2]=e.getZ(T)/g,u===4&&(v[R+3]=1)),s>=4&&(v[R+3]=e.getW(T)/g)}e.normalized=x,this.internalFormat=m,this.format=d,this.type=a,this.image.width=b,this.image.height=b,this.image.data=v,this.needsUpdate=!0,this.dispose(),e.itemSize=i,e.count=o}},Lt=class extends xr{constructor(){super(),this._forcedType=at}},zt=class extends xr{constructor(){super(),this._forcedType=X}}});function ju(n,e,t){let i=t.array,o=n.index?n.index.array:null;for(let s=0,r=e.length;s<r;s++){let l=3*s,c=3*e[s];for(let f=0;f<3;f++)i[l+f]=o?o[c+f]:c+f}}function Yu(n,e,t){let i=n._roots;if(i.length!==1)throw new Error("MeshBVHUniformStruct: Multi-root BVHs not supported.");let o=i[0],s=new Uint16Array(o),r=new Uint32Array(o),l=new Float32Array(o),c=o.byteLength/32,f=2*Math.ceil(Math.sqrt(c/2)),h=new Float32Array(4*f*f),u=Math.ceil(Math.sqrt(c)),a=new Uint32Array(2*u*u);for(let d=0;d<c;d++){let g=d*32/4,y=g*2,m=g;for(let b=0;b<3;b++)h[8*d+0+b]=l[m+0+b],h[8*d+4+b]=l[m+3+b];if(U(y,s)){let b=$(y,s),p=q(g,r),v=-65536|b;a[d*2+0]=v,a[d*2+1]=p}else{let b=r[g+6],p=Qe(g,r);a[d*2+0]=p,a[d*2+1]=b}}e.image.data=h,e.image.width=f,e.image.height=f,e.format=W,e.type=X,e.internalFormat="RGBA32F",e.minFilter=H,e.magFilter=H,e.generateMipmaps=!1,e.needsUpdate=!0,e.dispose(),t.image.data=a,t.image.width=u,t.image.height=u,t.format=Ri,t.type=at,t.internalFormat="RG32UI",t.minFilter=H,t.magFilter=H,t.generateMipmaps=!1,t.needsUpdate=!0,t.dispose()}var yr,Ga=A(()=>{N();ts();Te();ct();yr=class{constructor(){this.index=new Lt,this.position=new zt,this.bvhBounds=new te,this.bvhContents=new te,this._cachedIndexAttr=null,this.index.overrideItemSize=3}updateFrom(e){let{geometry:t}=e;if(Yu(e,this.bvhBounds,this.bvhContents),this.position.updateFrom(t.attributes.position),e.indirect){let i=e._indirectBuffer;if(this._cachedIndexAttr===null||this._cachedIndexAttr.count!==i.length)if(t.index)this._cachedIndexAttr=t.index.clone();else{let o=Lo(li(t));this._cachedIndexAttr=new ue(o,1,!1)}ju(t,i,this._cachedIndexAttr),this.index.updateFrom(this._cachedIndexAttr)}else this.index.updateFrom(t.index)}dispose(){let{index:e,position:t,bvhBounds:i,bvhContents:o}=this;e&&e.dispose(),t&&t.dispose(),i&&i.dispose(),o&&o.dispose()}}});var qa=A(()=>{});var is,ja=A(()=>{is=`

// A stack of uint32 indices can can store the indices for
// a perfectly balanced tree with a depth up to 31. Lower stack
// depth gets higher performance.
//
// However not all trees are balanced. Best value to set this to
// is the trees max depth.
#ifndef BVH_STACK_DEPTH
#define BVH_STACK_DEPTH 60
#endif

#ifndef INFINITY
#define INFINITY 1e20
#endif

// Utilities
uvec4 uTexelFetch1D( usampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

ivec4 iTexelFetch1D( isampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 texelFetch1D( sampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 textureSampleBarycoord( sampler2D tex, vec3 barycoord, uvec3 faceIndices ) {

	return
		barycoord.x * texelFetch1D( tex, faceIndices.x ) +
		barycoord.y * texelFetch1D( tex, faceIndices.y ) +
		barycoord.z * texelFetch1D( tex, faceIndices.z );

}

void ndcToCameraRay(
	vec2 coord, mat4 cameraWorld, mat4 invProjectionMatrix,
	out vec3 rayOrigin, out vec3 rayDirection
) {

	// get camera look direction and near plane for camera clipping
	vec4 lookDirection = cameraWorld * vec4( 0.0, 0.0, - 1.0, 0.0 );
	vec4 nearVector = invProjectionMatrix * vec4( 0.0, 0.0, - 1.0, 1.0 );
	float near = abs( nearVector.z / nearVector.w );

	// get the camera direction and position from camera matrices
	vec4 origin = cameraWorld * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec4 direction = invProjectionMatrix * vec4( coord, 0.5, 1.0 );
	direction /= direction.w;
	direction = cameraWorld * direction - origin;

	// slide the origin along the ray until it sits at the near clip plane position
	origin.xyz += direction.xyz * near / dot( direction, lookDirection );

	rayOrigin = origin.xyz;
	rayDirection = direction.xyz;

}
`});var Ya,Xa=A(()=>{Ya=`

float dot2( vec3 v ) {

	return dot( v, v );

}

// implementation from https://www.shadertoy.com/view/ttfGWl, though method 2 has been removed
// and is now available at this fork: https://www.shadertoy.com/view/WlB3zW
vec3 closestPointToTriangle( vec3 p, vec3 v0, vec3 v1, vec3 v2, out vec3 barycoord ) {

    vec3 v10 = v1 - v0;
    vec3 v21 = v2 - v1;
    vec3 v02 = v0 - v2;

	vec3 p0 = p - v0;
	vec3 p1 = p - v1;
	vec3 p2 = p - v2;

    vec3 nor = cross( v10, v02 );

    // method 2, in barycentric space
    vec3  q = cross( nor, p0 );
    float d = 1.0 / dot2( nor );
    float u = d * dot( q, v02 );
    float v = d * dot( q, v10 );
    float w = 1.0 - u - v;

	if( u < 0.0 ) {

		w = clamp( dot( p2, v02 ) / dot2( v02 ), 0.0, 1.0 );
		u = 0.0;
		v = 1.0 - w;

	} else if( v < 0.0 ) {

		u = clamp( dot( p0, v10 ) / dot2( v10 ), 0.0, 1.0 );
		v = 0.0;
		w = 1.0 - u;

	} else if( w < 0.0 ) {

		v = clamp( dot( p1, v21 ) / dot2( v21 ), 0.0, 1.0 );
		w = 0.0;
		u = 1.0 - v;

	}

	// output the barycoord in v0, v1, v2 weight order
	barycoord = vec3( w, u, v );
    return u * v1 + v * v2 + w * v0;

}

float distanceToTriangles(
	// geometry info and triangle range
	sampler2D positionAttr, usampler2D indexAttr, uint offset, uint count,

	// point and cut off range
	vec3 point, float closestDistanceSquared,

	// outputs
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord, inout float side, inout vec3 outPoint
) {

	bool found = false;
	vec3 localBarycoord;
	for ( uint i = offset, l = offset + count; i < l; i ++ ) {

		uvec3 indices = uTexelFetch1D( indexAttr, i ).xyz;
		vec3 a = texelFetch1D( positionAttr, indices.x ).rgb;
		vec3 b = texelFetch1D( positionAttr, indices.y ).rgb;
		vec3 c = texelFetch1D( positionAttr, indices.z ).rgb;

		// get the closest point and barycoord
		vec3 closestPoint = closestPointToTriangle( point, a, b, c, localBarycoord );
		vec3 delta = point - closestPoint;
		float sqDist = dot2( delta );
		if ( sqDist < closestDistanceSquared ) {

			// set the output results
			closestDistanceSquared = sqDist;
			faceIndices = uvec4( indices.xyz, i );
			faceNormal = normalize( cross( a - b, b - c ) );
			barycoord = localBarycoord;
			outPoint = closestPoint;
			side = sign( dot( faceNormal, delta ) );

		}

	}

	return closestDistanceSquared;

}

float distanceSqToBounds( vec3 point, vec3 boundsMin, vec3 boundsMax ) {

	vec3 clampedPoint = clamp( point, boundsMin, boundsMax );
	vec3 delta = point - clampedPoint;
	return dot( delta, delta );

}

float distanceSqToBVHNodeBoundsPoint( vec3 point, sampler2D bvhBounds, uint currNodeIndex ) {

	uint cni2 = currNodeIndex * 2u;
	vec3 boundsMin = texelFetch1D( bvhBounds, cni2 ).xyz;
	vec3 boundsMax = texelFetch1D( bvhBounds, cni2 + 1u ).xyz;
	return distanceSqToBounds( point, boundsMin, boundsMax );

}

// use a macro to hide the fact that we need to expand the struct into separate fields
#define	bvhClosestPointToPoint(		bvh,		point, maxDistance, faceIndices, faceNormal, barycoord, side, outPoint	)	_bvhClosestPointToPoint(		bvh.position, bvh.index, bvh.bvhBounds, bvh.bvhContents,		point, maxDistance, faceIndices, faceNormal, barycoord, side, outPoint	)

float _bvhClosestPointToPoint(
	// bvh info
	sampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, usampler2D bvh_bvhContents,

	// point to check
	vec3 point, float maxDistance,

	// output variables
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout vec3 outPoint
 ) {

	// stack needs to be twice as long as the deepest tree we expect because
	// we push both the left and right child onto the stack every traversal
	int pointer = 0;
	uint stack[ BVH_STACK_DEPTH ];
	stack[ 0 ] = 0u;

	float closestDistanceSquared = maxDistance * maxDistance;
	bool found = false;
	while ( pointer > - 1 && pointer < BVH_STACK_DEPTH ) {

		uint currNodeIndex = stack[ pointer ];
		pointer --;

		// check if we intersect the current bounds
		float boundsHitDistance = distanceSqToBVHNodeBoundsPoint( point, bvh_bvhBounds, currNodeIndex );
		if ( boundsHitDistance > closestDistanceSquared ) {

			continue;

		}

		uvec2 boundsInfo = uTexelFetch1D( bvh_bvhContents, currNodeIndex ).xy;
		bool isLeaf = bool( boundsInfo.x & 0xffff0000u );
		if ( isLeaf ) {

			uint count = boundsInfo.x & 0x0000ffffu;
			uint offset = boundsInfo.y;
			closestDistanceSquared = distanceToTriangles(
				bvh_position, bvh_index, offset, count, point, closestDistanceSquared,

				// outputs
				faceIndices, faceNormal, barycoord, side, outPoint
			);

		} else {

			uint leftIndex = currNodeIndex + 1u;
			uint splitAxis = boundsInfo.x & 0x0000ffffu;
			uint rightIndex = currNodeIndex + boundsInfo.y;
			bool leftToRight = distanceSqToBVHNodeBoundsPoint( point, bvh_bvhBounds, leftIndex ) < distanceSqToBVHNodeBoundsPoint( point, bvh_bvhBounds, rightIndex );//rayDirection[ splitAxis ] >= 0.0;
			uint c1 = leftToRight ? leftIndex : rightIndex;
			uint c2 = leftToRight ? rightIndex : leftIndex;

			// set c2 in the stack so we traverse it later. We need to keep track of a pointer in
			// the stack while we traverse. The second pointer added is the one that will be
			// traversed first
			pointer ++;
			stack[ pointer ] = c2;
			pointer ++;
			stack[ pointer ] = c1;

		}

	}

	return sqrt( closestDistanceSquared );

}
`});var rs,$a=A(()=>{rs=`

#ifndef TRI_INTERSECT_EPSILON
#define TRI_INTERSECT_EPSILON 1e-5
#endif

// Raycasting
bool intersectsBounds( vec3 rayOrigin, vec3 rayDirection, vec3 boundsMin, vec3 boundsMax, out float dist ) {

	// https://www.reddit.com/r/opengl/comments/8ntzz5/fast_glsl_ray_box_intersection/
	// https://tavianator.com/2011/ray_box.html
	vec3 invDir = 1.0 / rayDirection;

	// find intersection distances for each plane
	vec3 tMinPlane = invDir * ( boundsMin - rayOrigin );
	vec3 tMaxPlane = invDir * ( boundsMax - rayOrigin );

	// get the min and max distances from each intersection
	vec3 tMinHit = min( tMaxPlane, tMinPlane );
	vec3 tMaxHit = max( tMaxPlane, tMinPlane );

	// get the furthest hit distance
	vec2 t = max( tMinHit.xx, tMinHit.yz );
	float t0 = max( t.x, t.y );

	// get the minimum hit distance
	t = min( tMaxHit.xx, tMaxHit.yz );
	float t1 = min( t.x, t.y );

	// set distance to 0.0 if the ray starts inside the box
	dist = max( t0, 0.0 );

	return t1 >= dist;

}

bool intersectsTriangle(
	vec3 rayOrigin, vec3 rayDirection, vec3 a, vec3 b, vec3 c,
	out vec3 barycoord, out vec3 norm, out float dist, out float side
) {

	// https://stackoverflow.com/questions/42740765/intersection-between-line-and-triangle-in-3d
	vec3 edge1 = b - a;
	vec3 edge2 = c - a;
	norm = cross( edge1, edge2 );

	float det = - dot( rayDirection, norm );
	float invdet = 1.0 / det;

	vec3 AO = rayOrigin - a;
	vec3 DAO = cross( AO, rayDirection );

	vec4 uvt;
	uvt.x = dot( edge2, DAO ) * invdet;
	uvt.y = - dot( edge1, DAO ) * invdet;
	uvt.z = dot( AO, norm ) * invdet;
	uvt.w = 1.0 - uvt.x - uvt.y;

	// set the hit information
	barycoord = uvt.wxy; // arranged in A, B, C order
	dist = uvt.z;
	side = sign( det );
	norm = side * normalize( norm );

	// add an epsilon to avoid misses between triangles
	uvt += vec4( TRI_INTERSECT_EPSILON );

	return all( greaterThanEqual( uvt, vec4( 0.0 ) ) );

}

bool intersectTriangles(
	// geometry info and triangle range
	sampler2D positionAttr, usampler2D indexAttr, uint offset, uint count,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// outputs
	inout float minDistance, inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	bool found = false;
	vec3 localBarycoord, localNormal;
	float localDist, localSide;
	for ( uint i = offset, l = offset + count; i < l; i ++ ) {

		uvec3 indices = uTexelFetch1D( indexAttr, i ).xyz;
		vec3 a = texelFetch1D( positionAttr, indices.x ).rgb;
		vec3 b = texelFetch1D( positionAttr, indices.y ).rgb;
		vec3 c = texelFetch1D( positionAttr, indices.z ).rgb;

		if (
			intersectsTriangle( rayOrigin, rayDirection, a, b, c, localBarycoord, localNormal, localDist, localSide )
			&& localDist < minDistance
		) {

			found = true;
			minDistance = localDist;

			faceIndices = uvec4( indices.xyz, i );
			faceNormal = localNormal;

			side = localSide;
			barycoord = localBarycoord;
			dist = localDist;

		}

	}

	return found;

}

bool intersectsBVHNodeBounds( vec3 rayOrigin, vec3 rayDirection, sampler2D bvhBounds, uint currNodeIndex, out float dist ) {

	uint cni2 = currNodeIndex * 2u;
	vec3 boundsMin = texelFetch1D( bvhBounds, cni2 ).xyz;
	vec3 boundsMax = texelFetch1D( bvhBounds, cni2 + 1u ).xyz;
	return intersectsBounds( rayOrigin, rayDirection, boundsMin, boundsMax, dist );

}

// use a macro to hide the fact that we need to expand the struct into separate fields
#define	bvhIntersectFirstHit(		bvh,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)	_bvhIntersectFirstHit(		bvh.position, bvh.index, bvh.bvhBounds, bvh.bvhContents,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)

bool _bvhIntersectFirstHit(
	// bvh info
	sampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, usampler2D bvh_bvhContents,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// output variables split into separate variables due to output precision
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	// stack needs to be twice as long as the deepest tree we expect because
	// we push both the left and right child onto the stack every traversal
	int pointer = 0;
	uint stack[ BVH_STACK_DEPTH ];
	stack[ 0 ] = 0u;

	float triangleDistance = INFINITY;
	bool found = false;
	while ( pointer > - 1 && pointer < BVH_STACK_DEPTH ) {

		uint currNodeIndex = stack[ pointer ];
		pointer --;

		// check if we intersect the current bounds
		float boundsHitDistance;
		if (
			! intersectsBVHNodeBounds( rayOrigin, rayDirection, bvh_bvhBounds, currNodeIndex, boundsHitDistance )
			|| boundsHitDistance > triangleDistance
		) {

			continue;

		}

		uvec2 boundsInfo = uTexelFetch1D( bvh_bvhContents, currNodeIndex ).xy;
		bool isLeaf = bool( boundsInfo.x & 0xffff0000u );

		if ( isLeaf ) {

			uint count = boundsInfo.x & 0x0000ffffu;
			uint offset = boundsInfo.y;

			found = intersectTriangles(
				bvh_position, bvh_index, offset, count,
				rayOrigin, rayDirection, triangleDistance,
				faceIndices, faceNormal, barycoord, side, dist
			) || found;

		} else {

			uint leftIndex = currNodeIndex + 1u;
			uint splitAxis = boundsInfo.x & 0x0000ffffu;
			uint rightIndex = currNodeIndex + boundsInfo.y;

			bool leftToRight = rayDirection[ splitAxis ] >= 0.0;
			uint c1 = leftToRight ? leftIndex : rightIndex;
			uint c2 = leftToRight ? rightIndex : leftIndex;

			// set c2 in the stack so we traverse it later. We need to keep track of a pointer in
			// the stack while we traverse. The second pointer added is the one that will be
			// traversed first
			pointer ++;
			stack[ pointer ] = c2;

			pointer ++;
			stack[ pointer ] = c1;

		}

	}

	return found;

}
`});var Qa,Za=A(()=>{Qa=`
struct BVH {

	usampler2D index;
	sampler2D position;

	sampler2D bvhBounds;
	usampler2D bvhContents;

};
`});var dt={};pu(dt,{bvh_distance_functions:()=>Ya,bvh_ray_functions:()=>rs,bvh_struct_definitions:()=>Qa,common_functions:()=>is});var os=A(()=>{ja();Xa();$a();Za()});var Wp,br=A(()=>{Oo();Uo();Oa();La();za();Ua();ka();Va();Ha();Ct();ut();Ga();ts();qa();os();os();Wp=`
	${is}
	${rs}
`});function Tr(n,e,t=0){if(n.isInterleavedBufferAttribute){let i=n.itemSize;for(let o=0,s=n.count;o<s;o++){let r=o+t;e.setX(r,n.getX(o)),i>=2&&e.setY(r,n.getY(o)),i>=3&&e.setZ(r,n.getZ(o)),i>=4&&e.setW(r,n.getW(o))}}else{let i=e.array,o=i.constructor,s=i.BYTES_PER_ELEMENT*n.itemSize*t;new o(i.buffer,s,n.array.length).set(n.array)}}function pt(n,e=null){let t=n.array.constructor,i=n.normalized,o=n.itemSize,s=e===null?n.count:e;return new ue(new t(o*s),o,i)}function rt(n,e){if(!n&&!e)return!0;if(!!n!=!!e)return!1;let t=n.count===e.count,i=n.normalized===e.normalized,o=n.array.constructor===e.array.constructor,s=n.itemSize===e.itemSize;return!(!t||!i||!o||!s)}var wr=A(()=>{N()});function Xu(n){let e=n[0].index!==null,t=new Set(Object.keys(n[0].attributes));if(!n[0].getAttribute("position"))throw new Error("StaticGeometryGenerator: position attribute is required.");for(let i=0;i<n.length;++i){let o=n[i],s=0;if(e!==(o.index!==null))throw new Error("StaticGeometryGenerator: All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.");for(let r in o.attributes){if(!t.has(r))throw new Error('StaticGeometryGenerator: All geometries must have compatible attributes; make sure "'+r+'" attribute exists among all geometries, or in none of them.');s++}if(s!==t.size)throw new Error("StaticGeometryGenerator: All geometries must have the same number of attributes.")}}function $u(n){let e=0;for(let t=0,i=n.length;t<i;t++)e+=n[t].getIndex().count;return e}function Qu(n){let e=0;for(let t=0,i=n.length;t<i;t++)e+=n[t].getAttribute("position").count;return e}function Zu(n,e,t){n.index&&n.index.count!==e&&n.setIndex(null);let i=n.attributes;for(let o in i)i[o].count!==t&&n.deleteAttribute(o)}function Ka(n,e={},t=new Ie){let{useGroups:i=!1,forceUpdate:o=!1,skipAssigningAttributes:s=[],overwriteIndex:r=!0}=e;Xu(n);let l=n[0].index!==null,c=l?$u(n):-1,f=Qu(n);if(Zu(t,c,f),i){let u=0;for(let a=0,d=n.length;a<d;a++){let g=n[a],y;l?y=g.getIndex().count:y=g.getAttribute("position").count,t.addGroup(u,y,a),u+=y}}if(l){let u=!1;if(t.index||(t.setIndex(new ue(new Uint32Array(c),1,!1)),u=!0),u||r){let a=0,d=0,g=t.getIndex();for(let y=0,m=n.length;y<m;y++){let b=n[y],p=b.getIndex();if(!(!o&&!u&&s[y]))for(let x=0;x<p.count;++x)g.setX(a+x,p.getX(x)+d);a+=p.count,d+=b.getAttribute("position").count}}}let h=Object.keys(n[0].attributes);for(let u=0,a=h.length;u<a;u++){let d=!1,g=h[u];if(!t.getAttribute(g)){let b=n[0].getAttribute(g);t.setAttribute(g,pt(b,f)),d=!0}let y=0,m=t.getAttribute(g);for(let b=0,p=n.length;b<p;b++){let v=n[b],x=!o&&!d&&s[b],T=v.getAttribute(g);if(!x)if(g==="color"&&m.itemSize!==T.itemSize)for(let R=y,P=T.count;R<P;R++)T.setXYZW(R,m.getX(R),m.getY(R),m.getZ(R),1);else Tr(T,m,y);y+=T.count}}}var Ja=A(()=>{N();wr()});function el(n,e,t){let i=n.index,s=n.attributes.position.count,r=i?i.count:s,l=n.groups;l.length===0&&(l=[{count:r,start:0,materialIndex:0}]);let c=n.getAttribute("materialIndex");if(!c||c.count!==s){let h;t.length<=255?h=new Uint8Array(s):h=new Uint16Array(s),c=new ue(h,1,!1),n.deleteAttribute("materialIndex"),n.setAttribute("materialIndex",c)}let f=c.array;for(let h=0;h<l.length;h++){let u=l[h],a=u.start,d=u.count,g=Math.min(d,r-a),y=Array.isArray(e)?e[u.materialIndex]:e,m=t.indexOf(y);for(let b=0;b<g;b++){let p=a+b;i&&(p=i.getX(p)),f[p]=m}}}function tl(n,e){if(!n.index){let t=n.attributes.position.count,i=new Array(t);for(let o=0;o<t;o++)i[o]=o;n.setIndex(i)}if(!n.attributes.normal&&e&&e.includes("normal")&&n.computeVertexNormals(),!n.attributes.uv&&e&&e.includes("uv")){let t=n.attributes.position.count;n.setAttribute("uv",new ue(new Float32Array(t*2),2,!1))}if(!n.attributes.uv2&&e&&e.includes("uv2")){let t=n.attributes.position.count;n.setAttribute("uv2",new ue(new Float32Array(t*2),2,!1))}if(!n.attributes.tangent&&e&&e.includes("tangent"))if(n.attributes.uv&&n.attributes.normal)n.computeTangents();else{let t=n.attributes.position.count;n.setAttribute("tangent",new ue(new Float32Array(t*4),4,!1))}if(!n.attributes.color&&e&&e.includes("color")){let t=n.attributes.position.count,i=new Float32Array(t*4);i.fill(1),n.setAttribute("color",new ue(i,4))}}var ss=A(()=>{N()});function Ut(n){let e=0;if(n.byteLength!==0){let t=new Uint8Array(n);for(let i=0;i<n.byteLength;i++){let o=t[i];e=(e<<5)-e+o,e|=0}}return e}var _r=A(()=>{});function il(n){let e=n.uuid,t=Object.values(n.attributes);n.index&&(t.push(n.index),e+=`index|${n.index.version}`);let i=Object.keys(t).sort();for(let o of i){let s=t[o];e+=`${o}_${s.version}|`}return e}function rl(n){let e=n.skeleton;return e?(e.boneTexture||e.computeBoneTexture(),`${Ut(e.boneTexture.image.data.buffer)}_${e.boneTexture.uuid}`):null}var Sr,ol=A(()=>{N();_r();Sr=class{constructor(e=null){this.matrixWorld=new G,this.geometryHash=null,this.skeletonHash=null,this.primitiveCount=-1,e!==null&&this.updateFrom(e)}updateFrom(e){let t=e.geometry,i=(t.index?t.index.count:t.attributes.position.count)/3;this.matrixWorld.copy(e.matrixWorld),this.geometryHash=il(t),this.primitiveCount=i,this.skeletonHash=rl(e)}didChange(e){let t=e.geometry,i=(t.index?t.index.count:t.attributes.position.count)/3;return!(this.matrixWorld.equals(e.matrixWorld)&&this.geometryHash===il(t)&&this.skeletonHash===rl(e)&&this.primitiveCount===i)}}});function cl(n,e,t){let i=n.skeleton,o=n.geometry,s=i.bones,r=i.boneInverses;nl.fromBufferAttribute(o.attributes.skinIndex,e),al.fromBufferAttribute(o.attributes.skinWeight,e),Ar.elements.fill(0);for(let l=0;l<4;l++){let c=al.getComponent(l);if(c!==0){let f=nl.getComponent(l);ll.multiplyMatrices(s[f].matrixWorld,r[f]),Ku(Ar,ll,c)}}return Ar.multiply(n.bindMatrix).premultiply(n.bindMatrixInverse),t.transformDirection(Ar),t}function as(n,e,t,i,o){Mr.set(0,0,0);for(let s=0,r=n.length;s<r;s++){let l=e[s],c=n[s];l!==0&&(ns.fromBufferAttribute(c,i),t?Mr.addScaledVector(ns,l):Mr.addScaledVector(ns.sub(o),l))}o.add(Mr)}function Ku(n,e,t){let i=n.elements,o=e.elements;for(let s=0,r=o.length;s<r;s++)i[s]+=o[s]*t}function Ju(n){let{index:e,attributes:t}=n;if(e)for(let i=0,o=e.count;i<o;i+=3){let s=e.getX(i),r=e.getX(i+2);e.setX(i,r),e.setX(i+2,s)}else for(let i in t){let o=t[i],s=o.itemSize;for(let r=0,l=o.count;r<l;r+=3)for(let c=0;c<s;c++){let f=o.getComponent(r,c),h=o.getComponent(r+2,c);o.setComponent(r,c,h),o.setComponent(r+2,c,f)}}return n}function ul(n,e={},t=new Ie){e={applyWorldTransforms:!0,attributes:[],...e};let i=n.geometry,o=e.applyWorldTransforms,s=e.attributes.includes("normal"),r=e.attributes.includes("tangent"),l=i.attributes,c=t.attributes;for(let p in t.attributes)(!e.attributes.includes(p)||!(p in i.attributes))&&t.deleteAttribute(p);!t.index&&i.index&&(t.index=i.index.clone()),c.position||t.setAttribute("position",pt(l.position)),s&&!c.normal&&l.normal&&t.setAttribute("normal",pt(l.normal)),r&&!c.tangent&&l.tangent&&t.setAttribute("tangent",pt(l.tangent)),rt(i.index,t.index),rt(l.position,c.position),s&&rt(l.normal,c.normal),r&&rt(l.tangent,c.tangent);let f=l.position,h=s?l.normal:null,u=r?l.tangent:null,a=i.morphAttributes.position,d=i.morphAttributes.normal,g=i.morphAttributes.tangent,y=i.morphTargetsRelative,m=n.morphTargetInfluences,b=new qs;b.getNormalMatrix(n.matrixWorld),i.index&&t.index.array.set(i.index.array);for(let p=0,v=l.position.count;p<v;p++)gt.fromBufferAttribute(f,p),h&&vt.fromBufferAttribute(h,p),u&&(sl.fromBufferAttribute(u,p),xt.fromBufferAttribute(u,p)),m&&(a&&as(a,m,y,p,gt),d&&as(d,m,y,p,vt),g&&as(g,m,y,p,xt)),n.isSkinnedMesh&&(n.applyBoneTransform(p,gt),h&&cl(n,p,vt),u&&cl(n,p,xt)),o&&gt.applyMatrix4(n.matrixWorld),c.position.setXYZ(p,gt.x,gt.y,gt.z),h&&(o&&vt.applyNormalMatrix(b),c.normal.setXYZ(p,vt.x,vt.y,vt.z)),u&&(o&&xt.transformDirection(n.matrixWorld),c.tangent.setXYZW(p,xt.x,xt.y,xt.z,sl.w));for(let p in e.attributes){let v=e.attributes[p];v==="position"||v==="tangent"||v==="normal"||!(v in l)||(c[v]||t.setAttribute(v,pt(l[v])),rt(l[v],c[v]),Tr(l[v],c[v]))}return n.matrixWorld.determinant()<0&&Ju(t),t}var gt,vt,xt,sl,Mr,ns,nl,al,Ar,ll,fl=A(()=>{N();wr();gt=new D,vt=new D,xt=new D,sl=new Ye,Mr=new D,ns=new D,nl=new Ye,al=new Ye,Ar=new G,ll=new G});var Pr,hl=A(()=>{N();ol();fl();wr();Pr=class extends Ie{constructor(){super(),this.version=0,this.hash=null,this._diff=new Sr}isCompatible(e,t){let i=e.geometry;for(let o=0;o<t.length;o++){let s=t[o],r=i.attributes[s],l=this.attributes[s];if(r&&!rt(r,l))return!1}return!0}updateFrom(e,t){let i=this._diff;return i.didChange(e)?(ul(e,t,this),i.updateFrom(e),this.version++,this.hash=`${this.uuid}_${this.version}`,!0):!1}}});function ef(n,e){for(let t=0,i=n.length;t<i;t++)n[t].traverseVisible(s=>{s.isMesh&&e(s)})}function tf(n){let e=[];for(let t=0,i=n.length;t<i;t++){let o=n[t];Array.isArray(o.material)?e.push(...o.material):e.push(o.material)}return e}function rf(n,e,t){if(n.length===0){e.setIndex(null);let i=e.attributes;for(let o in i)e.deleteAttribute(o);for(let o in t.attributes)e.setAttribute(t.attributes[o],new ue(new Float32Array(0),4,!1))}else Ka(n,t,e);for(let i in e.attributes)e.attributes[i].needsUpdate=!0}var Rr,ls,cs,Ir,ml=A(()=>{N();Ja();ss();hl();Rr=0,ls=1,cs=2;Ir=class{constructor(e){this.objects=null,this.useGroups=!0,this.applyWorldTransforms=!0,this.generateMissingAttributes=!0,this.overwriteIndex=!0,this.attributes=["position","normal","color","tangent","uv","uv2"],this._intermediateGeometry=new Map,this._geometryMergeSets=new WeakMap,this._mergeOrder=[],this._dummyMesh=null,this.setObjects(e||[])}_getDummyMesh(){if(!this._dummyMesh){let e=new Di,t=new Ie;t.setAttribute("position",new ue(new Float32Array(9),3)),this._dummyMesh=new bt(t,e)}return this._dummyMesh}_getMeshes(){let e=[];return ef(this.objects,t=>{e.push(t)}),e.sort((t,i)=>t.uuid>i.uuid?1:t.uuid<i.uuid?-1:0),e.length===0&&e.push(this._getDummyMesh()),e}_updateIntermediateGeometries(){let{_intermediateGeometry:e}=this,t=this._getMeshes(),i=new Set(e.keys()),o={attributes:this.attributes,applyWorldTransforms:this.applyWorldTransforms};for(let s=0,r=t.length;s<r;s++){let l=t[s],c=l.uuid;i.delete(c);let f=e.get(c);(!f||!f.isCompatible(l,this.attributes))&&(f&&f.dispose(),f=new Pr,e.set(c,f)),f.updateFrom(l,o)&&this.generateMissingAttributes&&tl(f,this.attributes)}i.forEach(s=>{e.delete(s)})}setObjects(e){Array.isArray(e)?this.objects=[...e]:this.objects=[e]}generate(e=new Ie){let{useGroups:t,overwriteIndex:i,_intermediateGeometry:o,_geometryMergeSets:s}=this,r=this._getMeshes(),l=[],c=[],f=s.get(e)||[];this._updateIntermediateGeometries();let h=!1;r.length!==f.length&&(h=!0);for(let a=0,d=r.length;a<d;a++){let g=r[a],y=o.get(g.uuid);c.push(y);let m=f[a];!m||m.uuid!==y.uuid?(l.push(!1),h=!0):m.version!==y.version?l.push(!1):l.push(!0)}rf(c,e,{useGroups:t,forceUpdate:h,skipAssigningAttributes:l,overwriteIndex:i}),h&&e.dispose(),s.set(e,c.map(a=>({version:a.version,uuid:a.uuid})));let u=Rr;return h?u=cs:l.includes(!1)&&(u=ls),{changeType:u,materials:tf(r),geometry:e}}}});function of(n){let e=new Set;for(let t=0,i=n.length;t<i;t++){let o=n[t];for(let s in o){let r=o[s];r&&r.isTexture&&e.add(r)}}return Array.from(e)}function sf(n){let e=[],t=new Set;for(let o=0,s=n.length;o<s;o++)n[o].traverse(r=>{r.visible&&(r.isRectAreaLight||r.isSpotLight||r.isPointLight||r.isDirectionalLight)&&(e.push(r),r.iesMap&&t.add(r.iesMap))});let i=Array.from(t).sort((o,s)=>o.uuid<s.uuid?1:o.uuid>s.uuid?-1:0);return{lights:e,iesTextures:i}}var Er,us=A(()=>{N();br();ml();ss();Er=class{get initialized(){return!!this.bvh}constructor(e){this.bvhOptions={},this.attributes=["position","normal","tangent","color","uv","uv2"],this.generateBVH=!0,this.bvh=null,this.geometry=new Ie,this.staticGeometryGenerator=new Ir(e),this._bvhWorker=null,this._pendingGenerate=null,this._buildAsync=!1,this._materialUuids=null}setObjects(e){this.staticGeometryGenerator.setObjects(e)}setBVHWorker(e){this._bvhWorker=e}async generateAsync(e=null){if(!this._bvhWorker)throw new Error('PathTracingSceneGenerator: "setBVHWorker" must be called before "generateAsync" can be called.');if(this.bvh instanceof Promise)return this._pendingGenerate||(this._pendingGenerate=new Promise(async()=>(await this.bvh,this._pendingGenerate=null,this.generateAsync(e)))),this._pendingGenerate;{this._buildAsync=!0;let t=this.generate(e);return this._buildAsync=!1,t.bvh=this.bvh=await t.bvh,t}}generate(e=null){let{staticGeometryGenerator:t,geometry:i,attributes:o}=this,s=t.objects;t.attributes=o,s.forEach(a=>{a.traverse(d=>{d.isSkinnedMesh&&d.skeleton&&d.skeleton.update()})});let r=t.generate(i),l=r.materials,c=r.changeType!==Rr||this._materialUuids===null||this._materialUuids.length!==l.length;if(!c){for(let a=0,d=l.length;a<d;a++)if(l[a].uuid!==this._materialUuids[a]){c=!0;break}}let f=of(l),{lights:h,iesTextures:u}=sf(s);if(c&&(el(i,l,l),this._materialUuids=l.map(a=>a.uuid)),this.generateBVH){if(this.bvh instanceof Promise)throw new Error("PathTracingSceneGenerator: BVH is already building asynchronously.");if(r.changeType===cs){let a={strategy:2,maxLeafTris:1,indirect:!0,onProgress:e,...this.bvhOptions};this._buildAsync?this.bvh=this._bvhWorker.generate(i,a):this.bvh=new vr(i,a)}else r.changeType===ls&&this.bvh.refit()}return{bvhChanged:r.changeType!==Rr,bvh:this.bvh,needsMaterialIndexUpdate:c,lights:h,iesTextures:u,geometry:i,materials:l,textures:f,objects:s}}}});var ot,Cr=A(()=>{N();ot=class extends oe{set needsUpdate(e){super.needsUpdate=!0,this.dispatchEvent({type:"recompilation"})}constructor(e){super(e);for(let t in this.uniforms)Object.defineProperty(this,t,{get(){return this.uniforms[t].value},set(i){this.uniforms[t].value=i}})}setDefine(e,t=void 0){if(t==null){if(e in this.defines)return delete this.defines[e],this.needsUpdate=!0,!0}else if(this.defines[e]!==t)return this.defines[e]=t,this.needsUpdate=!0,!0;return!1}}});var Dr,dl=A(()=>{N();Cr();Dr=class extends ot{constructor(e){super({blending:ce,uniforms:{target1:{value:null},target2:{value:null},opacity:{value:1}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				uniform float opacity;

				uniform sampler2D target1;
				uniform sampler2D target2;

				varying vec2 vUv;

				void main() {

					vec4 color1 = texture2D( target1, vUv );
					vec4 color2 = texture2D( target2, vUv );

					float invOpacity = 1.0 - opacity;
					float totalAlpha = color1.a * invOpacity + color2.a * opacity;

					if ( color1.a != 0.0 || color2.a != 0.0 ) {

						gl_FragColor.rgb = color1.rgb * ( invOpacity * color1.a / totalAlpha ) + color2.rgb * ( opacity * color2.a / totalAlpha );
						gl_FragColor.a = totalAlpha;

					} else {

						gl_FragColor = vec4( 0.0 );

					}

				}`}),this.setValues(e)}}});function Fr(n=1){let e="uint";return n>1&&(e="uvec"+n),`
		${e} sobolReverseBits( ${e} x ) {

			x = ( ( ( x & 0xaaaaaaaau ) >> 1 ) | ( ( x & 0x55555555u ) << 1 ) );
			x = ( ( ( x & 0xccccccccu ) >> 2 ) | ( ( x & 0x33333333u ) << 2 ) );
			x = ( ( ( x & 0xf0f0f0f0u ) >> 4 ) | ( ( x & 0x0f0f0f0fu ) << 4 ) );
			x = ( ( ( x & 0xff00ff00u ) >> 8 ) | ( ( x & 0x00ff00ffu ) << 8 ) );
			return ( ( x >> 16 ) | ( x << 16 ) );

		}

		${e} sobolHashCombine( uint seed, ${e} v ) {

			return seed ^ ( v + ${e}( ( seed << 6 ) + ( seed >> 2 ) ) );

		}

		${e} sobolLaineKarrasPermutation( ${e} x, ${e} seed ) {

			x += seed;
			x ^= x * 0x6c50b47cu;
			x ^= x * 0xb82f1e52u;
			x ^= x * 0xc7afe638u;
			x ^= x * 0x8d22f6e6u;
			return x;

		}

		${e} nestedUniformScrambleBase2( ${e} x, ${e} seed ) {

			x = sobolLaineKarrasPermutation( x, seed );
			x = sobolReverseBits( x );
			return x;

		}
	`}function Br(n=1){let e="uint",t="float",i="",o=".r",s="1u";return n>1&&(e="uvec"+n,t="vec"+n,i=n+"",n===2?(o=".rg",s="uvec2( 1u, 2u )"):n===3?(o=".rgb",s="uvec3( 1u, 2u, 3u )"):(o="",s="uvec4( 1u, 2u, 3u, 4u )")),`

		${t} sobol${i}( int effect ) {

			uint seed = sobolGetSeed( sobolBounceIndex, uint( effect ) );
			uint index = sobolPathIndex;

			uint shuffle_seed = sobolHashCombine( seed, 0u );
			uint shuffled_index = nestedUniformScrambleBase2( sobolReverseBits( index ), shuffle_seed );
			${t} sobol_pt = sobolGetTexturePoint( shuffled_index )${o};
			${e} result = ${e}( sobol_pt * 16777216.0 );

			${e} seed2 = sobolHashCombine( seed, ${s} );
			result = nestedUniformScrambleBase2( result, seed2 );

			return SOBOL_FACTOR * ${t}( result >> 8 );

		}
	`}var Nr,pl,gl,fs=A(()=>{Nr=`

	// Utils
	const float SOBOL_FACTOR = 1.0 / 16777216.0;
	const uint SOBOL_MAX_POINTS = 256u * 256u;

	${Fr(1)}
	${Fr(2)}
	${Fr(3)}
	${Fr(4)}

	uint sobolHash( uint x ) {

		// finalizer from murmurhash3
		x ^= x >> 16;
		x *= 0x85ebca6bu;
		x ^= x >> 13;
		x *= 0xc2b2ae35u;
		x ^= x >> 16;
		return x;

	}

`,pl=`

	const uint SOBOL_DIRECTIONS_1[ 32 ] = uint[ 32 ](
		0x80000000u, 0xc0000000u, 0xa0000000u, 0xf0000000u,
		0x88000000u, 0xcc000000u, 0xaa000000u, 0xff000000u,
		0x80800000u, 0xc0c00000u, 0xa0a00000u, 0xf0f00000u,
		0x88880000u, 0xcccc0000u, 0xaaaa0000u, 0xffff0000u,
		0x80008000u, 0xc000c000u, 0xa000a000u, 0xf000f000u,
		0x88008800u, 0xcc00cc00u, 0xaa00aa00u, 0xff00ff00u,
		0x80808080u, 0xc0c0c0c0u, 0xa0a0a0a0u, 0xf0f0f0f0u,
		0x88888888u, 0xccccccccu, 0xaaaaaaaau, 0xffffffffu
	);

	const uint SOBOL_DIRECTIONS_2[ 32 ] = uint[ 32 ](
		0x80000000u, 0xc0000000u, 0x60000000u, 0x90000000u,
		0xe8000000u, 0x5c000000u, 0x8e000000u, 0xc5000000u,
		0x68800000u, 0x9cc00000u, 0xee600000u, 0x55900000u,
		0x80680000u, 0xc09c0000u, 0x60ee0000u, 0x90550000u,
		0xe8808000u, 0x5cc0c000u, 0x8e606000u, 0xc5909000u,
		0x6868e800u, 0x9c9c5c00u, 0xeeee8e00u, 0x5555c500u,
		0x8000e880u, 0xc0005cc0u, 0x60008e60u, 0x9000c590u,
		0xe8006868u, 0x5c009c9cu, 0x8e00eeeeu, 0xc5005555u
	);

	const uint SOBOL_DIRECTIONS_3[ 32 ] = uint[ 32 ](
		0x80000000u, 0xc0000000u, 0x20000000u, 0x50000000u,
		0xf8000000u, 0x74000000u, 0xa2000000u, 0x93000000u,
		0xd8800000u, 0x25400000u, 0x59e00000u, 0xe6d00000u,
		0x78080000u, 0xb40c0000u, 0x82020000u, 0xc3050000u,
		0x208f8000u, 0x51474000u, 0xfbea2000u, 0x75d93000u,
		0xa0858800u, 0x914e5400u, 0xdbe79e00u, 0x25db6d00u,
		0x58800080u, 0xe54000c0u, 0x79e00020u, 0xb6d00050u,
		0x800800f8u, 0xc00c0074u, 0x200200a2u, 0x50050093u
	);

	const uint SOBOL_DIRECTIONS_4[ 32 ] = uint[ 32 ](
		0x80000000u, 0x40000000u, 0x20000000u, 0xb0000000u,
		0xf8000000u, 0xdc000000u, 0x7a000000u, 0x9d000000u,
		0x5a800000u, 0x2fc00000u, 0xa1600000u, 0xf0b00000u,
		0xda880000u, 0x6fc40000u, 0x81620000u, 0x40bb0000u,
		0x22878000u, 0xb3c9c000u, 0xfb65a000u, 0xddb2d000u,
		0x78022800u, 0x9c0b3c00u, 0x5a0fb600u, 0x2d0ddb00u,
		0xa2878080u, 0xf3c9c040u, 0xdb65a020u, 0x6db2d0b0u,
		0x800228f8u, 0x400b3cdcu, 0x200fb67au, 0xb00ddb9du
	);

	uint getMaskedSobol( uint index, uint directions[ 32 ] ) {

		uint X = 0u;
		for ( int bit = 0; bit < 32; bit ++ ) {

			uint mask = ( index >> bit ) & 1u;
			X ^= mask * directions[ bit ];

		}
		return X;

	}

	vec4 generateSobolPoint( uint index ) {

		if ( index >= SOBOL_MAX_POINTS ) {

			return vec4( 0.0 );

		}

		// NOTE: this sobol "direction" is also available but we can't write out 5 components
		// uint x = index & 0x00ffffffu;
		uint x = sobolReverseBits( getMaskedSobol( index, SOBOL_DIRECTIONS_1 ) ) & 0x00ffffffu;
		uint y = sobolReverseBits( getMaskedSobol( index, SOBOL_DIRECTIONS_2 ) ) & 0x00ffffffu;
		uint z = sobolReverseBits( getMaskedSobol( index, SOBOL_DIRECTIONS_3 ) ) & 0x00ffffffu;
		uint w = sobolReverseBits( getMaskedSobol( index, SOBOL_DIRECTIONS_4 ) ) & 0x00ffffffu;

		return vec4( x, y, z, w ) * SOBOL_FACTOR;

	}

`,gl=`

	// Seeds
	uniform sampler2D sobolTexture;
	uint sobolPixelIndex = 0u;
	uint sobolPathIndex = 0u;
	uint sobolBounceIndex = 0u;

	uint sobolGetSeed( uint bounce, uint effect ) {

		return sobolHash(
			sobolHashCombine(
				sobolHashCombine(
					sobolHash( bounce ),
					sobolPixelIndex
				),
				effect
			)
		);

	}

	vec4 sobolGetTexturePoint( uint index ) {

		if ( index >= SOBOL_MAX_POINTS ) {

			index = index % SOBOL_MAX_POINTS;

		}

		uvec2 dim = uvec2( textureSize( sobolTexture, 0 ).xy );
		uint y = index / dim.x;
		uint x = index - y * dim.x;
		vec2 uv = vec2( x, y ) / vec2( dim );
		return texture( sobolTexture, uv );

	}

	${Br(1)}
	${Br(2)}
	${Br(3)}
	${Br(4)}

`});var hs,Or,vl=A(()=>{N();De();Cr();fs();hs=class extends ot{constructor(){super({blending:ce,uniforms:{resolution:{value:new L}},vertexShader:`

				varying vec2 vUv;
				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}
			`,fragmentShader:`

				${Nr}
				${pl}

				varying vec2 vUv;
				uniform vec2 resolution;
				void main() {

					uint index = uint( gl_FragCoord.y ) * uint( resolution.x ) + uint( gl_FragCoord.x );
					gl_FragColor = generateSobolPoint( index );

				}
			`})}},Or=class{generate(e,t=256){let i=new pe(t,t,{type:X,format:W,minFilter:H,magFilter:H,generateMipmaps:!1}),o=e.getRenderTarget();e.setRenderTarget(i);let s=new ne(new hs);return s.material.resolution.set(t,t),s.render(e),e.setRenderTarget(o),s.dispose(),i}}});var Lr,ms=A(()=>{N();Lr=class extends Fi{set bokehSize(e){this.fStop=this.getFocalLength()/e}get bokehSize(){return this.getFocalLength()/this.fStop}constructor(...e){super(...e),this.fStop=1.4,this.apertureBlades=0,this.apertureRotation=0,this.focusDistance=25,this.anamorphicRatio=1}copy(e,t){return super.copy(e,t),this.fStop=e.fStop,this.apertureBlades=e.apertureBlades,this.apertureRotation=e.apertureRotation,this.focusDistance=e.focusDistance,this.anamorphicRatio=e.anamorphicRatio,this}}});var zr,xl=A(()=>{ms();zr=class{constructor(){this.bokehSize=0,this.apertureBlades=0,this.apertureRotation=0,this.focusDistance=10,this.anamorphicRatio=1}updateFrom(e){e instanceof Lr?(this.bokehSize=e.bokehSize,this.apertureBlades=e.apertureBlades,this.apertureRotation=e.apertureRotation,this.focusDistance=e.focusDistance,this.anamorphicRatio=e.anamorphicRatio):(this.bokehSize=0,this.apertureRotation=0,this.apertureBlades=0,this.focusDistance=10,this.anamorphicRatio=1)}}});function Ur(n){let e=new Uint16Array(n.length);for(let t=0,i=n.length;t<i;++t)e[t]=re.toHalfFloat(n[t]);return e}var yl=A(()=>{N()});function bl(n,e,t=0,i=n.length){let o=t,s=t+i-1;for(;o<s;){let r=o+s>>1;n[r]<e?o=r+1:s=r}return o-t}function nf(n,e,t){return .2126*n+.7152*e+.0722*t}function af(n,e=Q){let t=n.clone();t.source=new Ys({...t.image});let{width:i,height:o,data:s}=t.image,r=s;if(t.type!==e){e===Q?r=new Uint16Array(s.length):r=new Float32Array(s.length);let l;s instanceof Int8Array||s instanceof Int16Array||s instanceof Int32Array?l=2**(8*s.BYTES_PER_ELEMENT-1)-1:l=2**(8*s.BYTES_PER_ELEMENT)-1;for(let c=0,f=s.length;c<f;c++){let h=s[c];t.type===Q&&(h=re.fromHalfFloat(s[c])),t.type!==X&&t.type!==Q&&(h/=l),e===Q&&(r[c]=re.toHalfFloat(h))}t.image.data=r,t.type=e}if(t.flipY){let l=r;r=r.slice();for(let c=0;c<o;c++)for(let f=0;f<i;f++){let h=o-c-1,u=4*(c*i+f),a=4*(h*i+f);r[a+0]=l[u+0],r[a+1]=l[u+1],r[a+2]=l[u+2],r[a+3]=l[u+3]}t.flipY=!1,t.image.data=r}return t}var kr,Tl=A(()=>{N();yl();kr=class{constructor(){let e=new te(Ur(new Float32Array([0,0,0,0])),1,1);e.type=Q,e.format=W,e.minFilter=me,e.magFilter=me,e.wrapS=he,e.wrapT=he,e.generateMipmaps=!1,e.needsUpdate=!0;let t=new te(Ur(new Float32Array([0,1])),1,2);t.type=Q,t.format=lt,t.minFilter=me,t.magFilter=me,t.generateMipmaps=!1,t.needsUpdate=!0;let i=new te(Ur(new Float32Array([0,0,1,1])),2,2);i.type=Q,i.format=lt,i.minFilter=me,i.magFilter=me,i.generateMipmaps=!1,i.needsUpdate=!0,this.map=e,this.marginalWeights=t,this.conditionalWeights=i,this.totalSum=0}getPixelWeight(e,t,i){return nf(e,t,i)}dispose(){this.marginalWeights.dispose(),this.conditionalWeights.dispose(),this.map.dispose()}updateFrom(e){let t=af(e);t.wrapS=he,t.wrapT=Pe;let{width:i,height:o,data:s}=t.image,r=new Float32Array(i*o),l=new Float32Array(i*o),c=new Float32Array(o),f=new Float32Array(o),h=0,u=0;for(let m=0;m<o;m++){let b=0;for(let p=0;p<i;p++){let v=m*i+p,x=re.fromHalfFloat(s[4*v+0]),T=re.fromHalfFloat(s[4*v+1]),R=re.fromHalfFloat(s[4*v+2]),P=this.getPixelWeight(x,T,R,m,o);b+=P,h+=P,r[v]=P,l[v]=b}if(b!==0)for(let p=m*i,v=m*i+i;p<v;p++)r[p]/=b,l[p]/=b;u+=b,c[m]=b,f[m]=u}if(u!==0)for(let m=0,b=c.length;m<b;m++)c[m]/=u,f[m]/=u;let a=new Uint16Array(o),d=new Uint16Array(i*o);for(let m=0;m<o;m++){let b=(m+1)/o,p=bl(f,b);a[m]=re.toHalfFloat((p+.5)/o)}for(let m=0;m<o;m++)for(let b=0;b<i;b++){let p=m*i+b,v=(b+1)/i,x=bl(l,v,m*i,i);d[p]=re.toHalfFloat((x+.5)/i)}this.dispose();let{marginalWeights:g,conditionalWeights:y}=this;g.image={width:o,height:1,data:a},g.needsUpdate=!0,y.image={width:i,height:o,data:d},y.needsUpdate=!0,this.totalSum=h,this.map=t,this.cdfMarginal=f,this.cdfConditional=l}}});var ds,lf,cf,uf,ff,hf,mf,Oe,Ae,wl,kt,_l,He,df,Vr,Sl=A(()=>{N();_r();ds=6,lf=11,cf=0,uf=1,ff=2,hf=3,mf=4,Oe=new D,Ae=new D,wl=new G,kt=new Gs,_l=new D,He=new D,df=new D(0,1,0),Vr=class{constructor(){let e=new te(new Float32Array(4),1,1);e.format=W,e.type=X,e.wrapS=Pe,e.wrapT=Pe,e.generateMipmaps=!1,e.minFilter=H,e.magFilter=H,this.tex=e,this.count=0}updateFrom(e,t=[]){let i=this.tex,o=Math.max(e.length*ds,1),s=Math.ceil(Math.sqrt(o));i.image.width!==s&&(i.dispose(),i.image.data=new Float32Array(s*s*4),i.image.width=s,i.image.height=s);let r=i.image.data;for(let c=0,f=e.length;c<f;c++){let h=e[c],u=c*ds*4,a=0;for(let g=0;g<ds*4;g++)r[u+g]=0;h.getWorldPosition(Ae),r[u+a++]=Ae.x,r[u+a++]=Ae.y,r[u+a++]=Ae.z;let d=cf;if(h.isRectAreaLight&&h.isCircular?d=uf:h.isSpotLight?d=ff:h.isDirectionalLight||h.isSunLight?d=hf:h.isPointLight&&(d=mf),r[u+a++]=d,r[u+a++]=h.color.r,r[u+a++]=h.color.g,r[u+a++]=h.color.b,r[u+a++]=h.intensity,h.getWorldQuaternion(kt),h.isRectAreaLight)Oe.set(h.width,0,0).applyQuaternion(kt),r[u+a++]=Oe.x,r[u+a++]=Oe.y,r[u+a++]=Oe.z,a++,Ae.set(0,h.height,0).applyQuaternion(kt),r[u+a++]=Ae.x,r[u+a++]=Ae.y,r[u+a++]=Ae.z,r[u+a++]=Oe.cross(Ae).length()*(h.isCircular?Math.PI/4:1);else if(h.isSpotLight){let g=h.radius||0;_l.setFromMatrixPosition(h.matrixWorld),He.setFromMatrixPosition(h.target.matrixWorld),wl.lookAt(_l,He,df),kt.setFromRotationMatrix(wl),Oe.set(1,0,0).applyQuaternion(kt),r[u+a++]=Oe.x,r[u+a++]=Oe.y,r[u+a++]=Oe.z,a++,Ae.set(0,1,0).applyQuaternion(kt),r[u+a++]=Ae.x,r[u+a++]=Ae.y,r[u+a++]=Ae.z,r[u+a++]=Math.PI*g*g,r[u+a++]=g,r[u+a++]=h.decay,r[u+a++]=h.distance,r[u+a++]=Math.cos(h.angle),r[u+a++]=Math.cos(h.angle*(1-h.penumbra)),r[u+a++]=h.iesMap?t.indexOf(h.iesMap):-1}else if(h.isPointLight){let g=Oe.setFromMatrixPosition(h.matrixWorld);r[u+a++]=g.x,r[u+a++]=g.y,r[u+a++]=g.z,a++,a+=4,a+=1,r[u+a++]=h.decay,r[u+a++]=h.distance}else if(h.isDirectionalLight){let g=Oe.setFromMatrixPosition(h.matrixWorld),y=Ae.setFromMatrixPosition(h.target.matrixWorld);He.subVectors(g,y).normalize(),r[u+a++]=He.x,r[u+a++]=He.y,r[u+a++]=He.z}else h.isSunLight&&(He.setFromMatrixPosition(h.matrixWorld).normalize(),r[u+a++]=He.x,r[u+a++]=He.y,r[u+a++]=He.z);r[u+lf]=h.visibleToCameraRays?1:0}this.count=e.length;let l=Ut(r.buffer);return this.hash!==l?(this.hash=l,i.needsUpdate=!0,!0):!1}}});function Ml(n,e,t,i,o){if(e>i)throw new Error;let s=n.length/e,r=n.constructor.BYTES_PER_ELEMENT*8,l=1;switch(n.constructor){case Uint8Array:case Uint16Array:case Uint32Array:l=2**r-1;break;case Int8Array:case Int16Array:case Int32Array:l=2**(r-1)-1;break}for(let c=0;c<s;c++){let f=4*c,h=e*c;for(let u=0;u<i;u++)t[o+f+u]=e>=u+1?n[h+u]/l:0}}var Hr,Al=A(()=>{N();br();Hr=class extends Xs{constructor(){super(),this._textures=[],this.type=X,this.format=W,this.internalFormat="RGBA32F"}updateAttribute(e,t){let i=this._textures[e];i.updateFrom(t);let o=i.image,s=this.image;if(o.width!==s.width||o.height!==s.height)throw new Error("FloatAttributeTextureArray: Attribute must be the same dimensions when updating single layer.");let{width:r,height:l,data:c}=s,h=r*l*4*e,u=t.itemSize;u===3&&(u=4),Ml(i.image.data,u,c,4,h),this.dispose(),this.needsUpdate=!0}setAttributes(e){let t=e[0].count,i=e.length;for(let u=0,a=i;u<a;u++)if(e[u].count!==t)throw new Error("FloatAttributeTextureArray: All attributes must have the same item count.");let o=this._textures;for(;o.length<i;){let u=new zt;o.push(u)}for(;o.length>i;)o.pop();for(let u=0,a=i;u<a;u++)o[u].updateFrom(e[u]);let r=o[0].image,l=this.image;(r.width!==l.width||r.height!==l.height||r.depth!==i)&&(l.width=r.width,l.height=r.height,l.depth=i,l.data=new Float32Array(l.width*l.height*l.depth*4));let{data:c,width:f,height:h}=l;for(let u=0,a=i;u<a;u++){let d=o[u],y=f*h*4*u,m=e[u].itemSize;m===3&&(m=4),Ml(d.image.data,m,c,4,y)}this.dispose(),this.needsUpdate=!0}}});var Wr,Pl=A(()=>{Al();Wr=class extends Hr{updateNormalAttribute(e){this.updateAttribute(0,e)}updateTangentAttribute(e){this.updateAttribute(1,e)}updateUvAttribute(e){this.updateAttribute(2,e)}updateColorAttribute(e){this.updateAttribute(3,e)}updateFrom(e,t,i,o){this.setAttributes([e,t,i,o])}}});function ps(n,e){return n.uuid<e.uuid?1:n.uuid>e.uuid?-1:0}function Gr(n){return`${n.source.uuid}:${n.colorSpace}`}function pf(n){let e=new Set,t=[];for(let i=0,o=n.length;i<o;i++){let s=n[i],r=Gr(s);e.has(r)||(e.add(r),t.push(s))}return t}function Il(n){let e=n.map(i=>i.iesMap||null).filter(i=>i),t=new Set(e);return Array.from(t).sort(ps)}function Rl(n){let e=new Set;for(let i=0,o=n.length;i<o;i++){let s=n[i];for(let r in s){let l=s[r];l&&l.isTexture&&e.add(l)}}let t=Array.from(e);return pf(t).sort(ps)}function El(n){let e=[];return n.traverseVisible(t=>{(t.isRectAreaLight||t.isSpotLight||t.isPointLight||t.isDirectionalLight||t.isSunLight)&&e.push(t)}),e.sort(ps)}var gs=A(()=>{});var jr,Cl,vs,qr,Dl=A(()=>{N();gs();_r();jr=47,Cl=jr*4,vs=class{constructor(){this._features={}}isUsed(e){return e in this._features}setUsed(e,t=!0){t===!1?delete this._features[e]:this._features[e]=!0}reset(){this._features={}}},qr=class extends te{constructor(){super(new Float32Array(4),1,1),this.format=W,this.type=X,this.wrapS=Pe,this.wrapT=Pe,this.minFilter=H,this.magFilter=H,this.generateMipmaps=!1,this.features=new vs}updateFrom(e,t){function i(g,y,m=-1){if(y in g&&g[y]){let b=Gr(g[y]);return u[b]}else return m}function o(g,y,m){return y in g?g[y]:m}function s(g,y,m,b){let p=g[y]&&g[y].isTexture?g[y]:null;if(p){p.matrixAutoUpdate&&p.updateMatrix();let v=p.matrix.elements,x=0;m[b+x++]=v[0],m[b+x++]=v[3],m[b+x++]=v[6],x++,m[b+x++]=v[1],m[b+x++]=v[4],m[b+x++]=v[7],x++}return 8}let r=0,l=e.length*jr,c=Math.ceil(Math.sqrt(l))||1,{image:f,features:h}=this,u={};for(let g=0,y=t.length;g<y;g++)u[Gr(t[g])]=g;f.width!==c&&(this.dispose(),f.data=new Float32Array(c*c*4),f.width=c,f.height=c);let a=f.data;h.reset();for(let g=0,y=e.length;g<y;g++){let m=e[g];if(m.isFogVolumeMaterial){h.setUsed("FOG");for(let v=0;v<Cl;v++)a[r+v]=0;a[r+0+0]=m.color.r,a[r+0+1]=m.color.g,a[r+0+2]=m.color.b,a[r+8+3]=o(m,"emissiveIntensity",0),a[r+12+0]=m.emissive.r,a[r+12+1]=m.emissive.g,a[r+12+2]=m.emissive.b,a[r+52+1]=m.density,a[r+52+3]=0,a[r+56+2]=4,r+=Cl;continue}a[r++]=m.color.r,a[r++]=m.color.g,a[r++]=m.color.b,a[r++]=i(m,"map"),a[r++]=o(m,"metalness",0),a[r++]=i(m,"metalnessMap"),a[r++]=o(m,"roughness",0),a[r++]=i(m,"roughnessMap"),a[r++]=o(m,"ior",1.5),a[r++]=o(m,"transmission",0),a[r++]=i(m,"transmissionMap"),a[r++]=o(m,"emissiveIntensity",0),"emissive"in m?(a[r++]=m.emissive.r,a[r++]=m.emissive.g,a[r++]=m.emissive.b):(a[r++]=0,a[r++]=0,a[r++]=0),a[r++]=i(m,"emissiveMap"),a[r++]=i(m,"normalMap"),"normalScale"in m?(a[r++]=m.normalScale.x,a[r++]=m.normalScale.y):(a[r++]=1,a[r++]=1),a[r++]=o(m,"clearcoat",0),a[r++]=i(m,"clearcoatMap"),a[r++]=o(m,"clearcoatRoughness",0),a[r++]=i(m,"clearcoatRoughnessMap"),a[r++]=i(m,"clearcoatNormalMap"),"clearcoatNormalScale"in m?(a[r++]=m.clearcoatNormalScale.x,a[r++]=m.clearcoatNormalScale.y):(a[r++]=1,a[r++]=1),r++,a[r++]=o(m,"sheen",0),"sheenColor"in m?(a[r++]=m.sheenColor.r,a[r++]=m.sheenColor.g,a[r++]=m.sheenColor.b):(a[r++]=0,a[r++]=0,a[r++]=0),a[r++]=i(m,"sheenColorMap"),a[r++]=o(m,"sheenRoughness",0),a[r++]=i(m,"sheenRoughnessMap"),a[r++]=i(m,"iridescenceMap"),a[r++]=i(m,"iridescenceThicknessMap"),a[r++]=o(m,"iridescence",0),a[r++]=o(m,"iridescenceIOR",1.3);let b=o(m,"iridescenceThicknessRange",[100,400]);a[r++]=b[0],a[r++]=b[1],"specularColor"in m?(a[r++]=m.specularColor.r,a[r++]=m.specularColor.g,a[r++]=m.specularColor.b):(a[r++]=1,a[r++]=1,a[r++]=1),a[r++]=i(m,"specularColorMap"),a[r++]=o(m,"specularIntensity",1),a[r++]=i(m,"specularIntensityMap");let p=o(m,"thickness",0)===0&&o(m,"attenuationDistance",1/0)===1/0;if(a[r++]=Number(p),r++,"attenuationColor"in m?(a[r++]=m.attenuationColor.r,a[r++]=m.attenuationColor.g,a[r++]=m.attenuationColor.b):(a[r++]=1,a[r++]=1,a[r++]=1),a[r++]=o(m,"attenuationDistance",1/0),a[r++]=i(m,"alphaMap"),a[r++]=m.opacity,a[r++]=m.alphaTest,!p&&m.transmission>0)a[r++]=0;else switch(m.side){case Zt:a[r++]=1;break;case wi:a[r++]=-1;break;case _i:a[r++]=0;break}a[r++]=Number(o(m,"matte",!1)),a[r++]=Number(o(m,"castShadow",!0)),a[r++]=Number(m.vertexColors)|Number(m.flatShading)<<1,a[r++]=Number(m.transparent),r+=s(m,"map",a,r),r+=s(m,"metalnessMap",a,r),r+=s(m,"roughnessMap",a,r),r+=s(m,"transmissionMap",a,r),r+=s(m,"emissiveMap",a,r),r+=s(m,"normalMap",a,r),r+=s(m,"clearcoatMap",a,r),r+=s(m,"clearcoatNormalMap",a,r),r+=s(m,"clearcoatRoughnessMap",a,r),r+=s(m,"sheenColorMap",a,r),r+=s(m,"sheenRoughnessMap",a,r),r+=s(m,"iridescenceMap",a,r),r+=s(m,"iridescenceThicknessMap",a,r),r+=s(m,"specularColorMap",a,r),r+=s(m,"specularIntensityMap",a,r),r+=s(m,"alphaMap",a,r)}let d=Ut(a.buffer);return this.hash!==d?(this.hash=d,this.needsUpdate=!0,!0):!1}}});function gf(n){return n?`${n.uuid}:${n.version}`:null}function vf(n,e){for(let t in e)t in n&&(n[t]=e[t])}var Fl,vi,xs,Bl=A(()=>{N();De();Fl=new de;vi=class extends $s{constructor(e,t,i){let o={format:W,type:nt,minFilter:me,magFilter:me,wrapS:he,wrapT:he,generateMipmaps:!1,...i};super(e,t,1,o),vf(this.texture,o),this.texture.setTextures=(...r)=>{this.setTextures(...r)},this.hashes=[null];let s=new ne(new xs);this.fsQuad=s}setTextures(e,t,i=this.width,o=this.height){let s=e.getRenderTarget(),r=e.toneMapping,l=e.getClearAlpha();e.getClearColor(Fl);let c=t.length||1;(i!==this.width||o!==this.height||this.depth!==c)&&(this.setSize(i,o,c),this.hashes=new Array(c).fill(null)),e.setClearColor(0,0),e.toneMapping=Is;let f=this.fsQuad,h=this.hashes,u=!1;for(let a=0,d=c;a<d;a++){let g=t[a],y=gf(g);g&&(h[a]!==y||g.isWebGLRenderTarget)&&(g.matrixAutoUpdate=!1,g.matrix.identity(),f.material.map=g,e.setRenderTarget(this,a),f.render(e),g.updateMatrix(),g.matrixAutoUpdate=!0,h[a]=y,u=!0)}return f.material.map=null,e.setClearColor(Fl,l),e.setRenderTarget(s),e.toneMapping=r,u}dispose(){super.dispose(),this.fsQuad.dispose()}},xs=class extends oe{get map(){return this.uniforms.map.value}set map(e){this.uniforms.map.value=e}constructor(){super({uniforms:{map:{value:null}},vertexShader:`
				varying vec2 vUv;
				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}
			`,fragmentShader:`
				uniform sampler2D map;
				varying vec2 vUv;
				void main() {

					gl_FragColor = texture2D( map, vUv );

				}
			`})}}});function xf(n,e=Math.random()){for(let t=n.length-1;t>0;t--){let i=Math.floor(e()*(t+1)),o=n[t];n[t]=n[i],n[i]=o}return n}var Yr,Nl=A(()=>{Yr=class{constructor(e,t,i=Math.random){let o=e**t,s=new Uint16Array(o),r=o;for(let l=0;l<o;l++)s[l]=l;this.samples=new Float32Array(t),this.strataCount=e,this.reset=function(){for(let l=0;l<o;l++)s[l]=l;r=0},this.reshuffle=function(){r=0},this.next=function(){let{samples:l}=this;r>=s.length&&(xf(s,i),this.reshuffle());let c=s[r++];for(let f=0;f<t;f++)l[f]=(c%e+i())/e,c=Math.floor(c/e);return l}}}});var Xr,Ol=A(()=>{Nl();Xr=class{constructor(e,t,i=Math.random){let o=0;for(let c of t)o+=c;let s=new Float32Array(o),r=[],l=0;for(let c of t){let f=new Yr(e,c,i);f.samples=new Float32Array(s.buffer,l,f.samples.length),l+=f.samples.length*4,r.push(f)}this.samples=s,this.strataCount=e,this.next=function(){for(let c of r)c.next();return s},this.reshuffle=function(){for(let c of r)c.reshuffle()},this.reset=function(){for(let c of r)c.reset()}}}});var ys,$r,Ll=A(()=>{N();Ol();ys=class{constructor(e=0){this.m=2147483648,this.a=1103515245,this.c=12345,this.seed=e}nextInt(){return this.seed=(this.a*this.seed+this.c)%this.m,this.seed}nextFloat(){return this.nextInt()/(this.m-1)}},$r=class extends te{constructor(e=1,t=1,i=8){super(new Float32Array(1),1,1,W,X),this.minFilter=H,this.magFilter=H,this.strata=i,this.sampler=null,this.generator=new ys,this.stableNoise=!1,this.random=()=>this.stableNoise?this.generator.nextFloat():Math.random(),this.init(e,t,i)}init(e=this.image.height,t=this.image.width,i=this.strata){let{image:o}=this;if(o.width===t&&o.height===e&&this.sampler!==null)return;let s=new Array(e*t).fill(4),r=new Xr(i,s,this.random);o.width=t,o.height=e,o.data=r.samples,this.sampler=r,this.dispose(),this.next()}next(){this.sampler.next(),this.needsUpdate=!0}reset(){this.sampler.reset(),this.generator.seed=0}}});function zl(n,e=Math.random){for(let t=n.length-1;t>0;t--){let i=~~((e()-1e-6)*t),o=n[t];n[t]=n[i],n[i]=o}}function Ul(n,e){n.fill(0);for(let t=0;t<e;t++)n[t]=1}var kl=A(()=>{});var xi,Vl=A(()=>{xi=class{constructor(e){this.count=0,this.size=-1,this.sigma=-1,this.radius=-1,this.lookupTable=null,this.score=null,this.binaryPattern=null,this.resize(e),this.setSigma(1.5)}findVoid(){let{score:e,binaryPattern:t}=this,i=1/0,o=-1;for(let s=0,r=t.length;s<r;s++){if(t[s]!==0)continue;let l=e[s];l<i&&(i=l,o=s)}return o}findCluster(){let{score:e,binaryPattern:t}=this,i=-1/0,o=-1;for(let s=0,r=t.length;s<r;s++){if(t[s]!==1)continue;let l=e[s];l>i&&(i=l,o=s)}return o}setSigma(e){if(e===this.sigma)return;let t=~~(Math.sqrt(20*e**2)+1),i=2*t+1,o=new Float32Array(i*i),s=e*e;for(let r=-t;r<=t;r++)for(let l=-t;l<=t;l++){let c=(t+l)*i+r+t,f=r*r+l*l;o[c]=Math.E**(-f/(2*s))}this.lookupTable=o,this.sigma=e,this.radius=t}resize(e){this.size!==e&&(this.size=e,this.score=new Float32Array(e*e),this.binaryPattern=new Uint8Array(e*e))}invert(){let{binaryPattern:e,score:t,size:i}=this;t.fill(0);for(let o=0,s=e.length;o<s;o++)if(e[o]===0){let r=~~(o/i),l=o-r*i;this.updateScore(l,r,1),e[o]=1}else e[o]=0}updateScore(e,t,i){let{size:o,score:s,lookupTable:r}=this,l=this.radius,c=2*l+1;for(let f=-l;f<=l;f++)for(let h=-l;h<=l;h++){let u=(l+h)*c+f+l,a=r[u],d=e+f;d=d<0?o+d:d%o;let g=t+h;g=g<0?o+g:g%o;let y=g*o+d;s[y]+=i*a}}addPointIndex(e){this.binaryPattern[e]=1;let t=this.size,i=~~(e/t),o=e-i*t;this.updateScore(o,i,1),this.count++}removePointIndex(e){this.binaryPattern[e]=0;let t=this.size,i=~~(e/t),o=e-i*t;this.updateScore(o,i,-1),this.count--}copy(e){this.resize(e.size),this.score.set(e.score),this.binaryPattern.set(e.binaryPattern),this.setSigma(e.sigma),this.count=e.count}}});var Qr,Hl=A(()=>{kl();Vl();Qr=class{constructor(){this.random=Math.random,this.sigma=1.5,this.size=64,this.majorityPointsRatio=.1,this.samples=new xi(1),this.savedSamples=new xi(1)}generate(){let{samples:e,savedSamples:t,sigma:i,majorityPointsRatio:o,size:s}=this;e.resize(s),e.setSigma(i);let r=Math.floor(s*s*o),l=e.binaryPattern;Ul(l,r),zl(l,this.random);for(let u=0,a=l.length;u<a;u++)l[u]===1&&e.addPointIndex(u);for(;;){let u=e.findCluster();e.removePointIndex(u);let a=e.findVoid();if(u===a){e.addPointIndex(u);break}e.addPointIndex(a)}let c=new Uint32Array(s*s);t.copy(e);let f;for(f=e.count-1;f>=0;){let u=e.findCluster();e.removePointIndex(u),c[u]=f,f--}let h=s*s;for(f=t.count;f<h/2;){let u=t.findVoid();t.addPointIndex(u),c[u]=f,f++}for(t.invert();f<h;){let u=t.findCluster();t.removePointIndex(u),c[u]=f,f++}return{data:c,maxValue:h}}}});function yf(n){return n>=3?4:n}function bf(n){switch(n){case 1:return lt;case 2:return Ii;default:return W}}var Zr,Wl=A(()=>{N();Hl();Zr=class extends te{constructor(e=64,t=1){super(new Float32Array(4),1,1,W,X),this.minFilter=H,this.magFilter=H,this.size=e,this.channels=t,this.update()}update(){let e=this.channels,t=this.size,i=new Qr;i.channels=e,i.size=t;let o=yf(e),s=bf(o);(this.image.width!==t||s!==this.format)&&(this.image.width=t,this.image.height=t,this.image.data=new Float32Array(t**2*o),this.format=s,this.dispose());let r=this.image.data;for(let l=0,c=e;l<c;l++){let f=i.generate(),h=f.data,u=f.maxValue;for(let a=0,d=h.length;a<d;a++){let g=h[a]/u;r[a*o+l]=g}}this.needsUpdate=!0}}});var Gl,ql=A(()=>{Gl=`

	struct PhysicalCamera {

		float focusDistance;
		float anamorphicRatio;
		float bokehSize;
		int apertureBlades;
		float apertureRotation;

	};

`});var jl,Yl=A(()=>{jl=`

	struct EquirectHdrInfo {

		sampler2D marginalWeights;
		sampler2D conditionalWeights;
		sampler2D map;

		float totalSum;

	};

`});var Xl,$l=A(()=>{Xl=`

	#define RECT_AREA_LIGHT_TYPE 0
	#define CIRC_AREA_LIGHT_TYPE 1
	#define SPOT_LIGHT_TYPE 2
	#define DIR_LIGHT_TYPE 3
	#define POINT_LIGHT_TYPE 4

	struct LightsInfo {

		sampler2D tex;
		uint count;

	};

	struct Light {

		vec3 position;
		int type;

		vec3 color;
		float intensity;

		vec3 u;
		vec3 v;
		float area;

		// spot light fields
		float radius;
		float near;
		float decay;
		float distance;
		float coneCos;
		float penumbraCos;
		int iesProfile;

	};

	Light readLightInfo( sampler2D tex, uint index ) {

		uint i = index * 6u;

		vec4 s0 = texelFetch1D( tex, i + 0u );
		vec4 s1 = texelFetch1D( tex, i + 1u );
		vec4 s2 = texelFetch1D( tex, i + 2u );
		vec4 s3 = texelFetch1D( tex, i + 3u );

		Light l;
		l.position = s0.rgb;
		l.type = int( round( s0.a ) );

		l.color = s1.rgb;
		l.intensity = s1.a;

		l.u = s2.rgb;
		l.v = s3.rgb;
		l.area = s3.a;

		if ( l.type == SPOT_LIGHT_TYPE || l.type == POINT_LIGHT_TYPE ) {

			vec4 s4 = texelFetch1D( tex, i + 4u );
			vec4 s5 = texelFetch1D( tex, i + 5u );
			l.radius = s4.r;
			l.decay = s4.g;
			l.distance = s4.b;
			l.coneCos = s4.a;

			l.penumbraCos = s5.r;
			l.iesProfile = int( round( s5.g ) );

		} else {

			l.radius = 0.0;
			l.decay = 0.0;
			l.distance = 0.0;

			l.coneCos = 0.0;
			l.penumbraCos = 0.0;
			l.iesProfile = - 1;

		}

		return l;

	}

`});var Ql,Zl=A(()=>{Ql=`

	struct Material {

		vec3 color;
		int map;

		float metalness;
		int metalnessMap;

		float roughness;
		int roughnessMap;

		float ior;
		float transmission;
		int transmissionMap;

		float emissiveIntensity;
		vec3 emissive;
		int emissiveMap;

		int normalMap;
		vec2 normalScale;

		float clearcoat;
		int clearcoatMap;
		int clearcoatNormalMap;
		vec2 clearcoatNormalScale;
		float clearcoatRoughness;
		int clearcoatRoughnessMap;

		int iridescenceMap;
		int iridescenceThicknessMap;
		float iridescence;
		float iridescenceIor;
		float iridescenceThicknessMinimum;
		float iridescenceThicknessMaximum;

		vec3 specularColor;
		int specularColorMap;

		float specularIntensity;
		int specularIntensityMap;
		bool thinFilm;

		vec3 attenuationColor;
		float attenuationDistance;

		int alphaMap;

		bool castShadow;
		float opacity;
		float alphaTest;

		float side;
		bool matte;

		float sheen;
		vec3 sheenColor;
		int sheenColorMap;
		float sheenRoughness;
		int sheenRoughnessMap;

		bool vertexColors;
		bool flatShading;
		bool transparent;
		bool fogVolume;

		mat3 mapTransform;
		mat3 metalnessMapTransform;
		mat3 roughnessMapTransform;
		mat3 transmissionMapTransform;
		mat3 emissiveMapTransform;
		mat3 normalMapTransform;
		mat3 clearcoatMapTransform;
		mat3 clearcoatNormalMapTransform;
		mat3 clearcoatRoughnessMapTransform;
		mat3 sheenColorMapTransform;
		mat3 sheenRoughnessMapTransform;
		mat3 iridescenceMapTransform;
		mat3 iridescenceThicknessMapTransform;
		mat3 specularColorMapTransform;
		mat3 specularIntensityMapTransform;
		mat3 alphaMapTransform;

	};

	mat3 readTextureTransform( sampler2D tex, uint index ) {

		mat3 textureTransform;

		vec4 row1 = texelFetch1D( tex, index );
		vec4 row2 = texelFetch1D( tex, index + 1u );

		textureTransform[0] = vec3(row1.r, row2.r, 0.0);
		textureTransform[1] = vec3(row1.g, row2.g, 0.0);
		textureTransform[2] = vec3(row1.b, row2.b, 1.0);

		return textureTransform;

	}

	Material readMaterialInfo( sampler2D tex, uint index ) {

		uint i = index * uint( MATERIAL_PIXELS );

		vec4 s0 = texelFetch1D( tex, i + 0u );
		vec4 s1 = texelFetch1D( tex, i + 1u );
		vec4 s2 = texelFetch1D( tex, i + 2u );
		vec4 s3 = texelFetch1D( tex, i + 3u );
		vec4 s4 = texelFetch1D( tex, i + 4u );
		vec4 s5 = texelFetch1D( tex, i + 5u );
		vec4 s6 = texelFetch1D( tex, i + 6u );
		vec4 s7 = texelFetch1D( tex, i + 7u );
		vec4 s8 = texelFetch1D( tex, i + 8u );
		vec4 s9 = texelFetch1D( tex, i + 9u );
		vec4 s10 = texelFetch1D( tex, i + 10u );
		vec4 s11 = texelFetch1D( tex, i + 11u );
		vec4 s12 = texelFetch1D( tex, i + 12u );
		vec4 s13 = texelFetch1D( tex, i + 13u );
		vec4 s14 = texelFetch1D( tex, i + 14u );

		Material m;
		m.color = s0.rgb;
		m.map = int( round( s0.a ) );

		m.metalness = s1.r;
		m.metalnessMap = int( round( s1.g ) );
		m.roughness = s1.b;
		m.roughnessMap = int( round( s1.a ) );

		m.ior = s2.r;
		m.transmission = s2.g;
		m.transmissionMap = int( round( s2.b ) );
		m.emissiveIntensity = s2.a;

		m.emissive = s3.rgb;
		m.emissiveMap = int( round( s3.a ) );

		m.normalMap = int( round( s4.r ) );
		m.normalScale = s4.gb;

		m.clearcoat = s4.a;
		m.clearcoatMap = int( round( s5.r ) );
		m.clearcoatRoughness = s5.g;
		m.clearcoatRoughnessMap = int( round( s5.b ) );
		m.clearcoatNormalMap = int( round( s5.a ) );
		m.clearcoatNormalScale = s6.rg;

		m.sheen = s6.a;
		m.sheenColor = s7.rgb;
		m.sheenColorMap = int( round( s7.a ) );
		m.sheenRoughness = s8.r;
		m.sheenRoughnessMap = int( round( s8.g ) );

		m.iridescenceMap = int( round( s8.b ) );
		m.iridescenceThicknessMap = int( round( s8.a ) );
		m.iridescence = s9.r;
		m.iridescenceIor = s9.g;
		m.iridescenceThicknessMinimum = s9.b;
		m.iridescenceThicknessMaximum = s9.a;

		m.specularColor = s10.rgb;
		m.specularColorMap = int( round( s10.a ) );

		m.specularIntensity = s11.r;
		m.specularIntensityMap = int( round( s11.g ) );
		m.thinFilm = bool( s11.b );

		m.attenuationColor = s12.rgb;
		m.attenuationDistance = s12.a;

		m.alphaMap = int( round( s13.r ) );

		m.opacity = s13.g;
		m.alphaTest = s13.b;
		m.side = s13.a;

		m.matte = bool( s14.r );
		m.castShadow = bool( s14.g );
		m.vertexColors = bool( int( s14.b ) & 1 );
		m.flatShading = bool( int( s14.b ) & 2 );
		m.fogVolume = bool( int( s14.b ) & 4 );
		m.transparent = bool( s14.a );

		uint firstTextureTransformIdx = i + 15u;

		// mat3( 1.0 ) is an identity matrix
		m.mapTransform = m.map == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx );
		m.metalnessMapTransform = m.metalnessMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 2u );
		m.roughnessMapTransform = m.roughnessMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 4u );
		m.transmissionMapTransform = m.transmissionMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 6u );
		m.emissiveMapTransform = m.emissiveMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 8u );
		m.normalMapTransform = m.normalMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 10u );
		m.clearcoatMapTransform = m.clearcoatMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 12u );
		m.clearcoatNormalMapTransform = m.clearcoatNormalMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 14u );
		m.clearcoatRoughnessMapTransform = m.clearcoatRoughnessMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 16u );
		m.sheenColorMapTransform = m.sheenColorMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 18u );
		m.sheenRoughnessMapTransform = m.sheenRoughnessMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 20u );
		m.iridescenceMapTransform = m.iridescenceMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 22u );
		m.iridescenceThicknessMapTransform = m.iridescenceThicknessMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 24u );
		m.specularColorMapTransform = m.specularColorMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 26u );
		m.specularIntensityMapTransform = m.specularIntensityMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 28u );
		m.alphaMapTransform = m.alphaMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 30u );

		return m;

	}

`});var Kl,Jl=A(()=>{Kl=`

	struct SurfaceRecord {

		// surface type
		bool volumeParticle;

		// geometry
		vec3 faceNormal;
		bool frontFace;
		vec3 normal;
		mat3 normalBasis;
		mat3 normalInvBasis;

		// cached properties
		float eta;
		float f0;

		// material
		float roughness;
		float filteredRoughness;
		float metalness;
		vec3 color;
		vec3 emission;

		// transmission
		float ior;
		float transmission;
		bool thinFilm;
		vec3 attenuationColor;
		float attenuationDistance;

		// clearcoat
		vec3 clearcoatNormal;
		mat3 clearcoatBasis;
		mat3 clearcoatInvBasis;
		float clearcoat;
		float clearcoatRoughness;
		float filteredClearcoatRoughness;

		// sheen
		float sheen;
		vec3 sheenColor;
		float sheenRoughness;

		// iridescence
		float iridescence;
		float iridescenceIor;
		float iridescenceThickness;

		// specular
		vec3 specularColor;
		float specularIntensity;
	};

	struct ScatterRecord {
		float specularPdf;
		float pdf;
		vec3 direction;
		vec3 color;
	};

`});var ec=A(()=>{ql();Yl();$l();Zl();Jl()});var tc,ic=A(()=>{tc=`

	// samples the the given environment map in the given direction
	vec3 sampleEquirectColor( sampler2D envMap, vec3 direction ) {

		return texture2D( envMap, equirectDirectionToUv( direction ) ).rgb;

	}

	// gets the pdf of the given direction to sample
	float equirectDirectionPdf( vec3 direction ) {

		vec2 uv = equirectDirectionToUv( direction );
		float theta = uv.y * PI;
		float sinTheta = sin( theta );
		if ( sinTheta == 0.0 ) {

			return 0.0;

		}

		return 1.0 / ( 2.0 * PI * PI * sinTheta );

	}

	// samples the color given env map with CDF and returns the pdf of the direction
	float sampleEquirect( vec3 direction, inout vec3 color ) {

		float totalSum = envMapInfo.totalSum;
		if ( totalSum == 0.0 ) {

			color = vec3( 0.0 );
			return 1.0;

		}

		vec2 uv = equirectDirectionToUv( direction );
		color = texture2D( envMapInfo.map, uv ).rgb;

		float lum = luminance( color );
		ivec2 resolution = textureSize( envMapInfo.map, 0 );
		float pdf = lum / totalSum;

		return float( resolution.x * resolution.y ) * pdf * equirectDirectionPdf( direction );

	}

	// samples a direction of the envmap with color and retrieves pdf
	float sampleEquirectProbability( vec2 r, inout vec3 color, inout vec3 direction ) {

		// sample env map cdf
		float v = texture2D( envMapInfo.marginalWeights, vec2( r.x, 0.0 ) ).x;
		float u = texture2D( envMapInfo.conditionalWeights, vec2( r.y, v ) ).x;
		vec2 uv = vec2( u, v );

		vec3 derivedDirection = equirectUvToDirection( uv );
		direction = derivedDirection;
		color = texture2D( envMapInfo.map, uv ).rgb;

		float totalSum = envMapInfo.totalSum;
		float lum = luminance( color );
		ivec2 resolution = textureSize( envMapInfo.map, 0 );
		float pdf = lum / totalSum;

		return float( resolution.x * resolution.y ) * pdf * equirectDirectionPdf( direction );

	}
`});var rc,oc=A(()=>{rc=`

	float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {

		return smoothstep( coneCosine, penumbraCosine, angleCosine );

	}

	float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {

		// based upon Frostbite 3 Moving to Physically-based Rendering
		// page 32, equation 26: E[window1]
		// https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), EPSILON );

		if ( cutoffDistance > 0.0 ) {

			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );

		}

		return distanceFalloff;

	}

	float getPhotometricAttenuation( sampler2DArray iesProfiles, int iesProfile, vec3 posToLight, vec3 lightDir, vec3 u, vec3 v ) {

		float cosTheta = dot( posToLight, lightDir );
		float angle = acos( cosTheta ) / PI;

		return texture2D( iesProfiles, vec3( angle, 0.0, iesProfile ) ).r;

	}

	struct LightRecord {

		float dist;
		vec3 direction;
		float pdf;
		vec3 emission;
		int type;

	};

	bool intersectLightAtIndex( sampler2D lights, vec3 rayOrigin, vec3 rayDirection, uint l, inout LightRecord lightRec ) {

		bool didHit = false;
		Light light = readLightInfo( lights, l );

		vec3 u = light.u;
		vec3 v = light.v;

		// check for backface
		vec3 normal = normalize( cross( u, v ) );
		if ( dot( normal, rayDirection ) > 0.0 ) {

			u *= 1.0 / dot( u, u );
			v *= 1.0 / dot( v, v );

			float dist;

			// MIS / light intersection is not supported for punctual lights.
			if(
				( light.type == RECT_AREA_LIGHT_TYPE && intersectsRectangle( light.position, normal, u, v, rayOrigin, rayDirection, dist ) ) ||
				( light.type == CIRC_AREA_LIGHT_TYPE && intersectsCircle( light.position, normal, u, v, rayOrigin, rayDirection, dist ) )
			) {

				float cosTheta = dot( rayDirection, normal );
				didHit = true;
				lightRec.dist = dist;
				lightRec.pdf = ( dist * dist ) / ( light.area * cosTheta );
				lightRec.emission = light.color * light.intensity;
				lightRec.direction = rayDirection;
				lightRec.type = light.type;

			}

		}

		return didHit;

	}

	LightRecord randomAreaLightSample( Light light, vec3 rayOrigin, vec2 ruv ) {

		vec3 randomPos;
		if( light.type == RECT_AREA_LIGHT_TYPE ) {

			// rectangular area light
			randomPos = light.position + light.u * ( ruv.x - 0.5 ) + light.v * ( ruv.y - 0.5 );

		} else if( light.type == CIRC_AREA_LIGHT_TYPE ) {

			// circular area light
			float r = 0.5 * sqrt( ruv.x );
			float theta = ruv.y * 2.0 * PI;
			float x = r * cos( theta );
			float y = r * sin( theta );

			randomPos = light.position + light.u * x + light.v * y;

		}

		vec3 toLight = randomPos - rayOrigin;
		float lightDistSq = dot( toLight, toLight );
		float dist = sqrt( lightDistSq );
		vec3 direction = toLight / dist;
		vec3 lightNormal = normalize( cross( light.u, light.v ) );

		LightRecord lightRec;
		lightRec.type = light.type;
		lightRec.emission = light.color * light.intensity;
		lightRec.dist = dist;
		lightRec.direction = direction;

		// TODO: the denominator is potentially zero
		lightRec.pdf = lightDistSq / ( light.area * dot( direction, lightNormal ) );

		return lightRec;

	}

	LightRecord randomSpotLightSample( Light light, sampler2DArray iesProfiles, vec3 rayOrigin, vec2 ruv ) {

		float radius = light.radius * sqrt( ruv.x );
		float theta = ruv.y * 2.0 * PI;
		float x = radius * cos( theta );
		float y = radius * sin( theta );

		vec3 u = light.u;
		vec3 v = light.v;
		vec3 normal = normalize( cross( u, v ) );

		float angle = acos( light.coneCos );
		float angleTan = tan( angle );
		float startDistance = light.radius / max( angleTan, EPSILON );

		vec3 randomPos = light.position - normal * startDistance + u * x + v * y;
		vec3 toLight = randomPos - rayOrigin;
		float lightDistSq = dot( toLight, toLight );
		float dist = sqrt( lightDistSq );

		vec3 direction = toLight / max( dist, EPSILON );
		float cosTheta = dot( direction, normal );

		float spotAttenuation = light.iesProfile != - 1 ?
			getPhotometricAttenuation( iesProfiles, light.iesProfile, direction, normal, u, v ) :
			getSpotAttenuation( light.coneCos, light.penumbraCos, cosTheta );

		float distanceAttenuation = getDistanceAttenuation( dist, light.distance, light.decay );
		LightRecord lightRec;
		lightRec.type = light.type;
		lightRec.dist = dist;
		lightRec.direction = direction;
		lightRec.emission = light.color * light.intensity * distanceAttenuation * spotAttenuation;
		lightRec.pdf = 1.0;

		return lightRec;

	}

	LightRecord randomLightSample( sampler2D lights, sampler2DArray iesProfiles, uint lightCount, vec3 rayOrigin, vec3 ruv ) {

		LightRecord result;

		// pick a random light
		uint l = uint( ruv.x * float( lightCount ) );
		Light light = readLightInfo( lights, l );

		if ( light.type == SPOT_LIGHT_TYPE ) {

			result = randomSpotLightSample( light, iesProfiles, rayOrigin, ruv.yz );

		} else if ( light.type == POINT_LIGHT_TYPE ) {

			vec3 lightRay = light.u - rayOrigin;
			float lightDist = length( lightRay );
			float cutoffDistance = light.distance;
			float distanceFalloff = 1.0 / max( pow( lightDist, light.decay ), 0.01 );
			if ( cutoffDistance > 0.0 ) {

				distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDist / cutoffDistance ) ) );

			}

			LightRecord rec;
			rec.direction = normalize( lightRay );
			rec.dist = length( lightRay );
			rec.pdf = 1.0;
			rec.emission = light.color * light.intensity * distanceFalloff;
			rec.type = light.type;
			result = rec;

		} else if ( light.type == DIR_LIGHT_TYPE ) {

			LightRecord rec;
			rec.dist = 1e10;
			rec.direction = light.u;
			rec.pdf = 1.0;
			rec.emission = light.color * light.intensity;
			rec.type = light.type;

			result = rec;

		} else {

			// sample the light
			result = randomAreaLightSample( light, rayOrigin, ruv.yz );

		}

		return result;

	}

`});var sc,nc=A(()=>{sc=`

	vec3 sampleHemisphere( vec3 n, vec2 uv ) {

		// https://www.rorydriscoll.com/2009/01/07/better-sampling/
		// https://graphics.pixar.com/library/OrthonormalB/paper.pdf
		float sign = n.z == 0.0 ? 1.0 : sign( n.z );
		float a = - 1.0 / ( sign + n.z );
		float b = n.x * n.y * a;
		vec3 b1 = vec3( 1.0 + sign * n.x * n.x * a, sign * b, - sign * n.x );
		vec3 b2 = vec3( b, sign + n.y * n.y * a, - n.y );

		float r = sqrt( uv.x );
		float theta = 2.0 * PI * uv.y;
		float x = r * cos( theta );
		float y = r * sin( theta );
		return x * b1 + y * b2 + sqrt( 1.0 - uv.x ) * n;

	}

	vec2 sampleTriangle( vec2 a, vec2 b, vec2 c, vec2 r ) {

		// get the edges of the triangle and the diagonal across the
		// center of the parallelogram
		vec2 e1 = a - b;
		vec2 e2 = c - b;
		vec2 diag = normalize( e1 + e2 );

		// pick the point in the parallelogram
		if ( r.x + r.y > 1.0 ) {

			r = vec2( 1.0 ) - r;

		}

		return e1 * r.x + e2 * r.y;

	}

	vec2 sampleCircle( vec2 uv ) {

		float angle = 2.0 * PI * uv.x;
		float radius = sqrt( uv.y );
		return vec2( cos( angle ), sin( angle ) ) * radius;

	}

	vec3 sampleSphere( vec2 uv ) {

		float u = ( uv.x - 0.5 ) * 2.0;
		float t = uv.y * PI * 2.0;
		float f = sqrt( 1.0 - u * u );

		return vec3( f * cos( t ), f * sin( t ), u );

	}

	vec2 sampleRegularPolygon( int sides, vec3 uvw ) {

		sides = max( sides, 3 );

		vec3 r = uvw;
		float anglePerSegment = 2.0 * PI / float( sides );
		float segment = floor( float( sides ) * r.x );

		float angle1 = anglePerSegment * segment;
		float angle2 = angle1 + anglePerSegment;
		vec2 a = vec2( sin( angle1 ), cos( angle1 ) );
		vec2 b = vec2( 0.0, 0.0 );
		vec2 c = vec2( sin( angle2 ), cos( angle2 ) );

		return sampleTriangle( a, b, c, r.yz );

	}

	// samples an aperture shape with the given number of sides. 0 means circle
	vec2 sampleAperture( int blades, vec3 uvw ) {

		return blades == 0 ?
			sampleCircle( uvw.xy ) :
			sampleRegularPolygon( blades, uvw );

	}


`});var ac=A(()=>{ic();oc();nc()});var lc,cc=A(()=>{lc=`

	bool totalInternalReflection( float cosTheta, float eta ) {

		float sinTheta = sqrt( 1.0 - cosTheta * cosTheta );
		return eta * sinTheta > 1.0;

	}

	// https://google.github.io/filament/Filament.md.html#materialsystem/diffusebrdf
	float schlickFresnel( float cosine, float f0 ) {

		return f0 + ( 1.0 - f0 ) * pow( 1.0 - cosine, 5.0 );

	}

	vec3 schlickFresnel( float cosine, vec3 f0 ) {

		return f0 + ( 1.0 - f0 ) * pow( 1.0 - cosine, 5.0 );

	}

	vec3 schlickFresnel( float cosine, vec3 f0, vec3 f90 ) {

		return f0 + ( f90 - f0 ) * pow( 1.0 - cosine, 5.0 );

	}

	float dielectricFresnel( float cosThetaI, float eta ) {

		// https://schuttejoe.github.io/post/disneybsdf/
		float ni = eta;
		float nt = 1.0;

		// Check for total internal reflection
		float sinThetaISq = 1.0f - cosThetaI * cosThetaI;
		float sinThetaTSq = eta * eta * sinThetaISq;
		if( sinThetaTSq >= 1.0 ) {

			return 1.0;

		}

		float sinThetaT = sqrt( sinThetaTSq );

		float cosThetaT = sqrt( max( 0.0, 1.0f - sinThetaT * sinThetaT ) );
		float rParallel = ( ( nt * cosThetaI ) - ( ni * cosThetaT ) ) / ( ( nt * cosThetaI ) + ( ni * cosThetaT ) );
		float rPerpendicular = ( ( ni * cosThetaI ) - ( nt * cosThetaT ) ) / ( ( ni * cosThetaI ) + ( nt * cosThetaT ) );
		return ( rParallel * rParallel + rPerpendicular * rPerpendicular ) / 2.0;

	}

	// https://raytracing.github.io/books/RayTracingInOneWeekend.html#dielectrics/schlickapproximation
	float iorRatioToF0( float eta ) {

		return pow( ( 1.0 - eta ) / ( 1.0 + eta ), 2.0 );

	}

	vec3 evaluateFresnel( float cosTheta, float eta, vec3 f0, vec3 f90 ) {

		if ( totalInternalReflection( cosTheta, eta ) ) {

			return f90;

		}

		return schlickFresnel( cosTheta, f0, f90 );

	}

	// TODO: disney fresnel was removed and replaced with this fresnel function to better align with
	// the glTF but is causing blown out pixels. Should be revisited
	// float evaluateFresnelWeight( float cosTheta, float eta, float f0 ) {

	// 	if ( totalInternalReflection( cosTheta, eta ) ) {

	// 		return 1.0;

	// 	}

	// 	return schlickFresnel( cosTheta, f0 );

	// }

	// https://schuttejoe.github.io/post/disneybsdf/
	float disneyFresnel( vec3 wo, vec3 wi, vec3 wh, float f0, float eta, float metalness ) {

		float dotHV = dot( wo, wh );
		if ( totalInternalReflection( dotHV, eta ) ) {

			return 1.0;

		}

		float dotHL = dot( wi, wh );
		float dielectricFresnel = dielectricFresnel( abs( dotHV ), eta );
		float metallicFresnel = schlickFresnel( dotHL, f0 );

		return mix( dielectricFresnel, metallicFresnel, metalness );

	}

`});var uc,fc=A(()=>{uc=`

	// Fast arccos approximation used to remove banding artifacts caused by numerical errors in acos.
	// This is a cubic Lagrange interpolating polynomial for x = [-1, -1/2, 0, 1/2, 1].
	// For more information see: https://github.com/gkjohnson/three-gpu-pathtracer/pull/171#issuecomment-1152275248
	float acosApprox( float x ) {

		x = clamp( x, -1.0, 1.0 );
		return ( - 0.69813170079773212 * x * x - 0.87266462599716477 ) * x + 1.5707963267948966;

	}

	// An acos with input values bound to the range [-1, 1].
	float acosSafe( float x ) {

		return acos( clamp( x, -1.0, 1.0 ) );

	}

	float saturateCos( float val ) {

		return clamp( val, 0.001, 1.0 );

	}

	float square( float t ) {

		return t * t;

	}

	vec2 square( vec2 t ) {

		return t * t;

	}

	vec3 square( vec3 t ) {

		return t * t;

	}

	vec4 square( vec4 t ) {

		return t * t;

	}

	vec2 rotateVector( vec2 v, float t ) {

		float ac = cos( t );
		float as = sin( t );
		return vec2(
			v.x * ac - v.y * as,
			v.x * as + v.y * ac
		);

	}

	// forms a basis with the normal vector as Z
	mat3 getBasisFromNormal( vec3 normal ) {

		vec3 other;
		if ( abs( normal.x ) > 0.5 ) {

			other = vec3( 0.0, 1.0, 0.0 );

		} else {

			other = vec3( 1.0, 0.0, 0.0 );

		}

		vec3 ortho = normalize( cross( normal, other ) );
		vec3 ortho2 = normalize( cross( normal, ortho ) );
		return mat3( ortho2, ortho, normal );

	}

`});var hc,mc=A(()=>{hc=`

	// Finds the point where the ray intersects the plane defined by u and v and checks if this point
	// falls in the bounds of the rectangle on that same plane.
	// Plane intersection: https://lousodrome.net/blog/light/2020/07/03/intersection-of-a-ray-and-a-plane/
	bool intersectsRectangle( vec3 center, vec3 normal, vec3 u, vec3 v, vec3 rayOrigin, vec3 rayDirection, inout float dist ) {

		float t = dot( center - rayOrigin, normal ) / dot( rayDirection, normal );

		if ( t > EPSILON ) {

			vec3 p = rayOrigin + rayDirection * t;
			vec3 vi = p - center;

			// check if p falls inside the rectangle
			float a1 = dot( u, vi );
			if ( abs( a1 ) <= 0.5 ) {

				float a2 = dot( v, vi );
				if ( abs( a2 ) <= 0.5 ) {

					dist = t;
					return true;

				}

			}

		}

		return false;

	}

	// Finds the point where the ray intersects the plane defined by u and v and checks if this point
	// falls in the bounds of the circle on that same plane. See above URL for a description of the plane intersection algorithm.
	bool intersectsCircle( vec3 position, vec3 normal, vec3 u, vec3 v, vec3 rayOrigin, vec3 rayDirection, inout float dist ) {

		float t = dot( position - rayOrigin, normal ) / dot( rayDirection, normal );

		if ( t > EPSILON ) {

			vec3 hit = rayOrigin + rayDirection * t;
			vec3 vi = hit - position;

			float a1 = dot( u, vi );
			float a2 = dot( v, vi );

			if( length( vec2( a1, a2 ) ) <= 0.5 ) {

				dist = t;
				return true;

			}

		}

		return false;

	}

`});var dc,pc=A(()=>{dc=`

	// add texel fetch functions for texture arrays
	vec4 texelFetch1D( sampler2DArray tex, int layer, uint index ) {

		uint width = uint( textureSize( tex, 0 ).x );
		uvec2 uv;
		uv.x = index % width;
		uv.y = index / width;

		return texelFetch( tex, ivec3( uv, layer ), 0 );

	}

	vec4 textureSampleBarycoord( sampler2DArray tex, int layer, vec3 barycoord, uvec3 faceIndices ) {

		return
			barycoord.x * texelFetch1D( tex, layer, faceIndices.x ) +
			barycoord.y * texelFetch1D( tex, layer, faceIndices.y ) +
			barycoord.z * texelFetch1D( tex, layer, faceIndices.z );

	}

`});var Kr,gc=A(()=>{Kr=`

	// TODO: possibly this should be renamed something related to material or path tracing logic

	#ifndef RAY_OFFSET
	#define RAY_OFFSET 1e-4
	#endif

	// adjust the hit point by the surface normal by a factor of some offset and the
	// maximum component-wise value of the current point to accommodate floating point
	// error as values increase.
	vec3 stepRayOrigin( vec3 rayOrigin, vec3 rayDirection, vec3 offset, float dist ) {

		vec3 point = rayOrigin + rayDirection * dist;
		vec3 absPoint = abs( point );
		float maxPoint = max( absPoint.x, max( absPoint.y, absPoint.z ) );
		return point + offset * ( maxPoint + 1.0 ) * RAY_OFFSET;

	}

	// https://github.com/KhronosGroup/glTF/blob/main/extensions/2.0/Khronos/KHR_materials_volume/README.md#attenuation
	vec3 transmissionAttenuation( float dist, vec3 attColor, float attDist ) {

		vec3 ot = - log( attColor ) / attDist;
		return exp( - ot * dist );

	}

	vec3 getHalfVector( vec3 wi, vec3 wo, float eta ) {

		// get the half vector - assuming if the light incident vector is on the other side
		// of the that it's transmissive.
		vec3 h;
		if ( wi.z > 0.0 ) {

			h = normalize( wi + wo );

		} else {

			// Scale by the ior ratio to retrieve the appropriate half vector
			// From Section 2.2 on computing the transmission half vector:
			// https://blog.selfshadow.com/publications/s2015-shading-course/burley/s2015_pbs_disney_bsdf_notes.pdf
			h = normalize( wi + wo * eta );

		}

		h *= sign( h.z );
		return h;

	}

	vec3 getHalfVector( vec3 a, vec3 b ) {

		return normalize( a + b );

	}

	// The discrepancy between interpolated surface normal and geometry normal can cause issues when a ray
	// is cast that is on the top side of the geometry normal plane but below the surface normal plane. If
	// we find a ray like that we ignore it to avoid artifacts.
	// This function returns if the direction is on the same side of both planes.
	bool isDirectionValid( vec3 direction, vec3 surfaceNormal, vec3 geometryNormal ) {

		bool aboveSurfaceNormal = dot( direction, surfaceNormal ) > 0.0;
		bool aboveGeometryNormal = dot( direction, geometryNormal ) > 0.0;
		return aboveSurfaceNormal == aboveGeometryNormal;

	}

	// ray sampling x and z are swapped to align with expected background view
	vec2 equirectDirectionToUv( vec3 direction ) {

		// from Spherical.setFromCartesianCoords
		vec2 uv = vec2( atan( direction.z, direction.x ), acos( direction.y ) );
		uv /= vec2( 2.0 * PI, PI );

		// apply adjustments to get values in range [0, 1] and y right side up
		uv.x += 0.5;
		uv.y = 1.0 - uv.y;
		return uv;

	}

	vec3 equirectUvToDirection( vec2 uv ) {

		// undo above adjustments
		uv.x -= 0.5;
		uv.y = 1.0 - uv.y;

		// from Vector3.setFromSphericalCoords
		float theta = uv.x * 2.0 * PI;
		float phi = uv.y * PI;

		float sinPhi = sin( phi );

		return vec3( sinPhi * cos( theta ), cos( phi ), sinPhi * sin( theta ) );

	}

	// power heuristic for multiple importance sampling
	float misHeuristic( float a, float b ) {

		float aa = a * a;
		float bb = b * b;
		return aa / ( aa + bb );

	}

	// tentFilter from Peter Shirley's 'Realistic Ray Tracing (2nd Edition)' book, pg. 60
	// erichlof/THREE.js-PathTracing-Renderer/
	float tentFilter( float x ) {

		return x < 0.5 ? sqrt( 2.0 * x ) - 1.0 : 1.0 - sqrt( 2.0 - ( 2.0 * x ) );

	}
`});var bs=A(()=>{cc();fc();mc();pc();gc()});var Ts,xc=A(()=>{Ts=`

	// https://www.shadertoy.com/view/wltcRS
	uvec4 WHITE_NOISE_SEED;

	void rng_initialize( vec2 p, int frame ) {

		// white noise seed
		WHITE_NOISE_SEED = uvec4( p, uint( frame ), uint( p.x ) + uint( p.y ) );

	}

	// https://www.pcg-random.org/
	void pcg4d( inout uvec4 v ) {

		v = v * 1664525u + 1013904223u;
		v.x += v.y * v.w;
		v.y += v.z * v.x;
		v.z += v.x * v.y;
		v.w += v.y * v.z;
		v = v ^ ( v >> 16u );
		v.x += v.y*v.w;
		v.y += v.z*v.x;
		v.z += v.x*v.y;
		v.w += v.y*v.z;

	}

	// returns [ 0, 1 ]
	float pcgRand() {

		pcg4d( WHITE_NOISE_SEED );
		return float( WHITE_NOISE_SEED.x ) / float( 0xffffffffu );

	}

	vec2 pcgRand2() {

		pcg4d( WHITE_NOISE_SEED );
		return vec2( WHITE_NOISE_SEED.xy ) / float(0xffffffffu);

	}

	vec3 pcgRand3() {

		pcg4d( WHITE_NOISE_SEED );
		return vec3( WHITE_NOISE_SEED.xyz ) / float( 0xffffffffu );

	}

	vec4 pcgRand4() {

		pcg4d( WHITE_NOISE_SEED );
		return vec4( WHITE_NOISE_SEED ) / float( 0xffffffffu );

	}
`});var yc,bc=A(()=>{yc=`

	uniform sampler2D stratifiedTexture;
	uniform sampler2D stratifiedOffsetTexture;

	uint sobolPixelIndex = 0u;
	uint sobolPathIndex = 0u;
	uint sobolBounceIndex = 0u;
	vec4 pixelSeed = vec4( 0 );

	vec4 rand4( int v ) {

		ivec2 uv = ivec2( v, sobolBounceIndex );
		vec4 stratifiedSample = texelFetch( stratifiedTexture, uv, 0 );
		return fract( stratifiedSample + pixelSeed.r ); // blue noise + stratified samples

	}

	vec3 rand3( int v ) {

		return rand4( v ).xyz;

	}

	vec2 rand2( int v ) {

		return rand4( v ).xy;

	}

	float rand( int v ) {

		return rand4( v ).x;

	}

	void rng_initialize( vec2 screenCoord, int frame ) {

		// tile the small noise texture across the entire screen
		ivec2 noiseSize = ivec2( textureSize( stratifiedOffsetTexture, 0 ) );
		ivec2 pixel = ivec2( screenCoord.xy ) % noiseSize;
		vec2 pixelWidth = 1.0 / vec2( noiseSize );
		vec2 uv = vec2( pixel ) * pixelWidth + pixelWidth * 0.5;

		// note that using "texelFetch" here seems to break Android for some reason
		pixelSeed = texture( stratifiedOffsetTexture, uv );

	}

`});var Tc=A(()=>{xc();fs();bc()});var wc,_c=A(()=>{wc=`

	// diffuse
	float diffuseEval( vec3 wo, vec3 wi, vec3 wh, SurfaceRecord surf, inout vec3 color ) {

		// https://schuttejoe.github.io/post/disneybsdf/
		float fl = schlickFresnel( wi.z, 0.0 );
		float fv = schlickFresnel( wo.z, 0.0 );

		float metalFactor = ( 1.0 - surf.metalness );
		float transFactor = ( 1.0 - surf.transmission );
		float rr = 0.5 + 2.0 * surf.roughness * fl * fl;
		float retro = rr * ( fl + fv + fl * fv * ( rr - 1.0f ) );
		float lambert = ( 1.0f - 0.5f * fl ) * ( 1.0f - 0.5f * fv );

		// TODO: subsurface approx?

		// float F = evaluateFresnelWeight( dot( wo, wh ), surf.eta, surf.f0 );
		float F = disneyFresnel( wo, wi, wh, surf.f0, surf.eta, surf.metalness );
		color = ( 1.0 - F ) * transFactor * metalFactor * wi.z * surf.color * ( retro + lambert ) / PI;

		return wi.z / PI;

	}

	vec3 diffuseDirection( vec3 wo, SurfaceRecord surf ) {

		vec3 lightDirection = sampleSphere( rand2( 11 ) );
		lightDirection.z += 1.0;
		lightDirection = normalize( lightDirection );

		return lightDirection;

	}

	// specular
	float specularEval( vec3 wo, vec3 wi, vec3 wh, SurfaceRecord surf, inout vec3 color ) {

		// if roughness is set to 0 then D === NaN which results in black pixels
		float metalness = surf.metalness;
		float roughness = surf.filteredRoughness;

		float eta = surf.eta;
		float f0 = surf.f0;

		vec3 f0Color = mix( f0 * surf.specularColor * surf.specularIntensity, surf.color, surf.metalness );
		vec3 f90Color = vec3( mix( surf.specularIntensity, 1.0, surf.metalness ) );
		vec3 F = evaluateFresnel( dot( wo, wh ), eta, f0Color, f90Color );

		vec3 iridescenceF = evalIridescence( 1.0, surf.iridescenceIor, dot( wi, wh ), surf.iridescenceThickness, f0Color );
		F = mix( F, iridescenceF,  surf.iridescence );

		// PDF
		// See 14.1.1 Microfacet BxDFs in https://www.pbr-book.org/
		float incidentTheta = acos( wo.z );
		float G = ggxShadowMaskG2( wi, wo, roughness );
		float D = ggxDistribution( wh, roughness );
		float G1 = ggxShadowMaskG1( incidentTheta, roughness );
		float ggxPdf = D * G1 * max( 0.0, abs( dot( wo, wh ) ) ) / abs ( wo.z );

		color = wi.z * F * G * D / ( 4.0 * abs( wi.z * wo.z ) );
		return ggxPdf / ( 4.0 * dot( wo, wh ) );

	}

	vec3 specularDirection( vec3 wo, SurfaceRecord surf ) {

		// sample ggx vndf distribution which gives a new normal
		float roughness = surf.filteredRoughness;
		vec3 halfVector = ggxDirection(
			wo,
			vec2( roughness ),
			rand2( 12 )
		);

		// apply to new ray by reflecting off the new normal
		return - reflect( wo, halfVector );

	}


	// transmission
	/*
	float transmissionEval( vec3 wo, vec3 wi, vec3 wh, SurfaceRecord surf, inout vec3 color ) {

		// See section 4.2 in https://www.cs.cornell.edu/~srm/publications/EGSR07-btdf.pdf

		float filteredRoughness = surf.filteredRoughness;
		float eta = surf.eta;
		bool frontFace = surf.frontFace;
		bool thinFilm = surf.thinFilm;

		color = surf.transmission * surf.color;

		float denom = pow( eta * dot( wi, wh ) + dot( wo, wh ), 2.0 );
		return ggxPDF( wo, wh, filteredRoughness ) / denom;

	}

	vec3 transmissionDirection( vec3 wo, SurfaceRecord surf ) {

		float filteredRoughness = surf.filteredRoughness;
		float eta = surf.eta;
		bool frontFace = surf.frontFace;

		// sample ggx vndf distribution which gives a new normal
		vec3 halfVector = ggxDirection(
			wo,
			vec2( filteredRoughness ),
			rand2( 13 )
		);

		vec3 lightDirection = refract( normalize( - wo ), halfVector, eta );
		if ( surf.thinFilm ) {

			lightDirection = - refract( normalize( - lightDirection ), - vec3( 0.0, 0.0, 1.0 ), 1.0 / eta );

		}

		return normalize( lightDirection );

	}
	*/

	// TODO: This is just using a basic cosine-weighted specular distribution with an
	// incorrect PDF value at the moment. Update it to correctly use a GGX distribution
	float transmissionEval( vec3 wo, vec3 wi, vec3 wh, SurfaceRecord surf, inout vec3 color ) {

		color = surf.transmission * surf.color;

		// PDF
		// float F = evaluateFresnelWeight( dot( wo, wh ), surf.eta, surf.f0 );
		// float F = disneyFresnel( wo, wi, wh, surf.f0, surf.eta, surf.metalness );
		// if ( F >= 1.0 ) {

		// 	return 0.0;

		// }

		// return 1.0 / ( 1.0 - F );

		// reverted to previous to transmission. The above was causing black pixels
		float eta = surf.eta;
		float f0 = surf.f0;
		float cosTheta = min( wo.z, 1.0 );
		float sinTheta = sqrt( 1.0 - cosTheta * cosTheta );
		float reflectance = schlickFresnel( cosTheta, f0 );
		bool cannotRefract = eta * sinTheta > 1.0;
		if ( cannotRefract ) {

			return 0.0;

		}

		return 1.0 / ( 1.0 - reflectance );

	}

	vec3 transmissionDirection( vec3 wo, SurfaceRecord surf ) {

		float roughness = surf.filteredRoughness;
		float eta = surf.eta;
		vec3 halfVector = normalize( vec3( 0.0, 0.0, 1.0 ) + sampleSphere( rand2( 13 ) ) * roughness );
		vec3 lightDirection = refract( normalize( - wo ), halfVector, eta );

		if ( surf.thinFilm ) {

			lightDirection = - refract( normalize( - lightDirection ), - vec3( 0.0, 0.0, 1.0 ), 1.0 / eta );

		}
		return normalize( lightDirection );

	}

	// clearcoat
	float clearcoatEval( vec3 wo, vec3 wi, vec3 wh, SurfaceRecord surf, inout vec3 color ) {

		float ior = 1.5;
		float f0 = iorRatioToF0( ior );
		bool frontFace = surf.frontFace;
		float roughness = surf.filteredClearcoatRoughness;

		float eta = frontFace ? 1.0 / ior : ior;
		float G = ggxShadowMaskG2( wi, wo, roughness );
		float D = ggxDistribution( wh, roughness );
		float F = schlickFresnel( dot( wi, wh ), f0 );

		float fClearcoat = F * D * G / ( 4.0 * abs( wi.z * wo.z ) );
		color = color * ( 1.0 - surf.clearcoat * F ) + fClearcoat * surf.clearcoat * wi.z;

		// PDF
		// See equation (27) in http://jcgt.org/published/0003/02/03/
		return ggxPDF( wo, wh, roughness ) / ( 4.0 * dot( wi, wh ) );

	}

	vec3 clearcoatDirection( vec3 wo, SurfaceRecord surf ) {

		// sample ggx vndf distribution which gives a new normal
		float roughness = surf.filteredClearcoatRoughness;
		vec3 halfVector = ggxDirection(
			wo,
			vec2( roughness ),
			rand2( 14 )
		);

		// apply to new ray by reflecting off the new normal
		return - reflect( wo, halfVector );

	}

	// sheen
	vec3 sheenColor( vec3 wo, vec3 wi, vec3 wh, SurfaceRecord surf ) {

		float cosThetaO = saturateCos( wo.z );
		float cosThetaI = saturateCos( wi.z );
		float cosThetaH = wh.z;

		float D = velvetD( cosThetaH, surf.sheenRoughness );
		float G = velvetG( cosThetaO, cosThetaI, surf.sheenRoughness );

		// See equation (1) in http://www.aconty.com/pdf/s2017_pbs_imageworks_sheen.pdf
		vec3 color = surf.sheenColor;
		color *= D * G / ( 4.0 * abs( cosThetaO * cosThetaI ) );

		return color;

	}

	// bsdf
	void getLobeWeights(
		vec3 wo, vec3 wi, vec3 wh, vec3 clearcoatWo, SurfaceRecord surf,
		inout float diffuseWeight, inout float specularWeight, inout float transmissionWeight, inout float clearcoatWeight
	) {

		float metalness = surf.metalness;
		float transmission = surf.transmission;
		// float fEstimate = evaluateFresnelWeight( dot( wo, wh ), surf.eta, surf.f0 );
		float fEstimate = disneyFresnel( wo, wi, wh, surf.f0, surf.eta, surf.metalness );

		float transSpecularProb = mix( max( 0.25, fEstimate ), 1.0, metalness );
		float diffSpecularProb = 0.5 + 0.5 * metalness;

		diffuseWeight = ( 1.0 - transmission ) * ( 1.0 - diffSpecularProb );
		specularWeight = transmission * transSpecularProb + ( 1.0 - transmission ) * diffSpecularProb;
		transmissionWeight = transmission * ( 1.0 - transSpecularProb );
		clearcoatWeight = surf.clearcoat * schlickFresnel( clearcoatWo.z, 0.04 );

		float totalWeight = diffuseWeight + specularWeight + transmissionWeight + clearcoatWeight;
		diffuseWeight /= totalWeight;
		specularWeight /= totalWeight;
		transmissionWeight /= totalWeight;
		clearcoatWeight /= totalWeight;
	}

	float bsdfEval(
		vec3 wo, vec3 clearcoatWo, vec3 wi, vec3 clearcoatWi, SurfaceRecord surf,
		float diffuseWeight, float specularWeight, float transmissionWeight, float clearcoatWeight, inout float specularPdf, inout vec3 color
	) {

		float metalness = surf.metalness;
		float transmission = surf.transmission;

		float spdf = 0.0;
		float dpdf = 0.0;
		float tpdf = 0.0;
		float cpdf = 0.0;
		color = vec3( 0.0 );

		vec3 halfVector = getHalfVector( wi, wo, surf.eta );

		// diffuse
		if ( diffuseWeight > 0.0 && wi.z > 0.0 ) {

			dpdf = diffuseEval( wo, wi, halfVector, surf, color );
			color *= 1.0 - surf.transmission;

		}

		// ggx specular
		if ( specularWeight > 0.0 && wi.z > 0.0 ) {

			vec3 outColor;
			spdf = specularEval( wo, wi, getHalfVector( wi, wo ), surf, outColor );
			color += outColor;

		}

		// transmission
		if ( transmissionWeight > 0.0 && wi.z < 0.0 ) {

			tpdf = transmissionEval( wo, wi, halfVector, surf, color );

		}

		// sheen
		color *= mix( 1.0, sheenAlbedoScaling( wo, wi, surf ), surf.sheen );
		color += sheenColor( wo, wi, halfVector, surf ) * surf.sheen;

		// clearcoat
		if ( clearcoatWi.z >= 0.0 && clearcoatWeight > 0.0 ) {

			vec3 clearcoatHalfVector = getHalfVector( clearcoatWo, clearcoatWi );
			cpdf = clearcoatEval( clearcoatWo, clearcoatWi, clearcoatHalfVector, surf, color );

		}

		float pdf =
			dpdf * diffuseWeight
			+ spdf * specularWeight
			+ tpdf * transmissionWeight
			+ cpdf * clearcoatWeight;

		// retrieve specular rays for the shadows flag
		specularPdf = spdf * specularWeight + cpdf * clearcoatWeight;

		return pdf;

	}

	float bsdfResult( vec3 worldWo, vec3 worldWi, SurfaceRecord surf, inout vec3 color ) {

		if ( surf.volumeParticle ) {

			color = surf.color / ( 4.0 * PI );
			return 1.0 / ( 4.0 * PI );

		}

		vec3 wo = normalize( surf.normalInvBasis * worldWo );
		vec3 wi = normalize( surf.normalInvBasis * worldWi );

		vec3 clearcoatWo = normalize( surf.clearcoatInvBasis * worldWo );
		vec3 clearcoatWi = normalize( surf.clearcoatInvBasis * worldWi );

		vec3 wh = getHalfVector( wo, wi, surf.eta );
		float diffuseWeight;
		float specularWeight;
		float transmissionWeight;
		float clearcoatWeight;
		getLobeWeights( wo, wi, wh, clearcoatWo, surf, diffuseWeight, specularWeight, transmissionWeight, clearcoatWeight );

		float specularPdf;
		return bsdfEval( wo, clearcoatWo, wi, clearcoatWi, surf, diffuseWeight, specularWeight, transmissionWeight, clearcoatWeight, specularPdf, color );

	}

	ScatterRecord bsdfSample( vec3 worldWo, SurfaceRecord surf ) {

		if ( surf.volumeParticle ) {

			ScatterRecord sampleRec;
			sampleRec.specularPdf = 0.0;
			sampleRec.pdf = 1.0 / ( 4.0 * PI );
			sampleRec.direction = sampleSphere( rand2( 16 ) );
			sampleRec.color = surf.color / ( 4.0 * PI );
			return sampleRec;

		}

		vec3 wo = normalize( surf.normalInvBasis * worldWo );
		vec3 clearcoatWo = normalize( surf.clearcoatInvBasis * worldWo );
		mat3 normalBasis = surf.normalBasis;
		mat3 invBasis = surf.normalInvBasis;
		mat3 clearcoatNormalBasis = surf.clearcoatBasis;
		mat3 clearcoatInvBasis = surf.clearcoatInvBasis;

		float diffuseWeight;
		float specularWeight;
		float transmissionWeight;
		float clearcoatWeight;
		// using normal and basically-reflected ray since we don't have proper half vector here
		getLobeWeights( wo, wo, vec3( 0, 0, 1 ), clearcoatWo, surf, diffuseWeight, specularWeight, transmissionWeight, clearcoatWeight );

		float pdf[4];
		pdf[0] = diffuseWeight;
		pdf[1] = specularWeight;
		pdf[2] = transmissionWeight;
		pdf[3] = clearcoatWeight;

		float cdf[4];
		cdf[0] = pdf[0];
		cdf[1] = pdf[1] + cdf[0];
		cdf[2] = pdf[2] + cdf[1];
		cdf[3] = pdf[3] + cdf[2];

		if( cdf[3] != 0.0 ) {

			float invMaxCdf = 1.0 / cdf[3];
			cdf[0] *= invMaxCdf;
			cdf[1] *= invMaxCdf;
			cdf[2] *= invMaxCdf;
			cdf[3] *= invMaxCdf;

		} else {

			cdf[0] = 1.0;
			cdf[1] = 0.0;
			cdf[2] = 0.0;
			cdf[3] = 0.0;

		}

		vec3 wi;
		vec3 clearcoatWi;

		float r = rand( 15 );
		if ( r <= cdf[0] ) { // diffuse

			wi = diffuseDirection( wo, surf );
			clearcoatWi = normalize( clearcoatInvBasis * normalize( normalBasis * wi ) );

		} else if ( r <= cdf[1] ) { // specular

			wi = specularDirection( wo, surf );
			clearcoatWi = normalize( clearcoatInvBasis * normalize( normalBasis * wi ) );

		} else if ( r <= cdf[2] ) { // transmission / refraction

			wi = transmissionDirection( wo, surf );
			clearcoatWi = normalize( clearcoatInvBasis * normalize( normalBasis * wi ) );

		} else if ( r <= cdf[3] ) { // clearcoat

			clearcoatWi = clearcoatDirection( clearcoatWo, surf );
			wi = normalize( invBasis * normalize( clearcoatNormalBasis * clearcoatWi ) );

		}

		ScatterRecord result;
		result.pdf = bsdfEval( wo, clearcoatWo, wi, clearcoatWi, surf, diffuseWeight, specularWeight, transmissionWeight, clearcoatWeight, result.specularPdf, result.color );
		result.direction = normalize( surf.normalBasis * wi );

		return result;

	}

`});var Sc,Mc=A(()=>{Sc=`

	// returns the hit distance given the material density
	float intersectFogVolume( Material material, float u ) {

		// https://raytracing.github.io/books/RayTracingTheNextWeek.html#volumes/constantdensitymediums
		return material.opacity == 0.0 ? INFINITY : ( - 1.0 / material.opacity ) * log( u );

	}

	ScatterRecord sampleFogVolume( SurfaceRecord surf, vec2 uv ) {

		ScatterRecord sampleRec;
		sampleRec.specularPdf = 0.0;
		sampleRec.pdf = 1.0 / ( 2.0 * PI );
		sampleRec.direction = sampleSphere( uv );
		sampleRec.color = surf.color;
		return sampleRec;

	}

`});var Ac,Pc=A(()=>{Ac=`

	// The GGX functions provide sampling and distribution information for normals as output so
	// in order to get probability of scatter direction the half vector must be computed and provided.
	// [0] https://www.cs.cornell.edu/~srm/publications/EGSR07-btdf.pdf
	// [1] https://hal.archives-ouvertes.fr/hal-01509746/document
	// [2] http://jcgt.org/published/0007/04/01/
	// [4] http://jcgt.org/published/0003/02/03/

	// trowbridge-reitz === GGX === GTR

	vec3 ggxDirection( vec3 incidentDir, vec2 roughness, vec2 uv ) {

		// TODO: try GGXVNDF implementation from reference [2], here. Needs to update ggxDistribution
		// function below, as well

		// Implementation from reference [1]
		// stretch view
		vec3 V = normalize( vec3( roughness * incidentDir.xy, incidentDir.z ) );

		// orthonormal basis
		vec3 T1 = ( V.z < 0.9999 ) ? normalize( cross( V, vec3( 0.0, 0.0, 1.0 ) ) ) : vec3( 1.0, 0.0, 0.0 );
		vec3 T2 = cross( T1, V );

		// sample point with polar coordinates (r, phi)
		float a = 1.0 / ( 1.0 + V.z );
		float r = sqrt( uv.x );
		float phi = ( uv.y < a ) ? uv.y / a * PI : PI + ( uv.y - a ) / ( 1.0 - a ) * PI;
		float P1 = r * cos( phi );
		float P2 = r * sin( phi ) * ( ( uv.y < a ) ? 1.0 : V.z );

		// compute normal
		vec3 N = P1 * T1 + P2 * T2 + V * sqrt( max( 0.0, 1.0 - P1 * P1 - P2 * P2 ) );

		// unstretch
		N = normalize( vec3( roughness * N.xy, max( 0.0, N.z ) ) );

		return N;

	}

	// Below are PDF and related functions for use in a Monte Carlo path tracer
	// as specified in Appendix B of the following paper
	// See equation (34) from reference [0]
	float ggxLamda( float theta, float roughness ) {

		float tanTheta = tan( theta );
		float tanTheta2 = tanTheta * tanTheta;
		float alpha2 = roughness * roughness;

		float numerator = - 1.0 + sqrt( 1.0 + alpha2 * tanTheta2 );
		return numerator / 2.0;

	}

	// See equation (34) from reference [0]
	float ggxShadowMaskG1( float theta, float roughness ) {

		return 1.0 / ( 1.0 + ggxLamda( theta, roughness ) );

	}

	// See equation (125) from reference [4]
	float ggxShadowMaskG2( vec3 wi, vec3 wo, float roughness ) {

		float incidentTheta = acos( wi.z );
		float scatterTheta = acos( wo.z );
		return 1.0 / ( 1.0 + ggxLamda( incidentTheta, roughness ) + ggxLamda( scatterTheta, roughness ) );

	}

	// See equation (33) from reference [0]
	float ggxDistribution( vec3 halfVector, float roughness ) {

		float a2 = roughness * roughness;
		a2 = max( EPSILON, a2 );
		float cosTheta = halfVector.z;
		float cosTheta4 = pow( cosTheta, 4.0 );

		if ( cosTheta == 0.0 ) return 0.0;

		float theta = acosSafe( halfVector.z );
		float tanTheta = tan( theta );
		float tanTheta2 = pow( tanTheta, 2.0 );

		float denom = PI * cosTheta4 * pow( a2 + tanTheta2, 2.0 );
		return ( a2 / denom );

	}

	// See equation (3) from reference [2]
	float ggxPDF( vec3 wi, vec3 halfVector, float roughness ) {

		float incidentTheta = acos( wi.z );
		float D = ggxDistribution( halfVector, roughness );
		float G1 = ggxShadowMaskG1( incidentTheta, roughness );

		return D * G1 * max( 0.0, dot( wi, halfVector ) ) / wi.z;

	}

`});var Ic,Rc=A(()=>{Ic=`

	// XYZ to sRGB color space
	const mat3 XYZ_TO_REC709 = mat3(
		3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);

	vec3 fresnel0ToIor( vec3 fresnel0 ) {

		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );

	}

	// Conversion FO/IOR
	vec3 iorToFresnel0( vec3 transmittedIor, float incidentIor ) {

		return square( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );

	}

	// ior is a value between 1.0 and 3.0. 1.0 is air interface
	float iorToFresnel0( float transmittedIor, float incidentIor ) {

		return square( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ) );

	}

	// Fresnel equations for dielectric/dielectric interfaces. See https://belcour.github.io/blog/research/2017/05/01/brdf-thin-film.html
	vec3 evalSensitivity( float OPD, vec3 shift ) {

		float phase = 2.0 * PI * OPD * 1.0e-9;

		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );

		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - square( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * square( phase ) );
		xyz /= 1.0685e-7;

		vec3 srgb = XYZ_TO_REC709 * xyz;
		return srgb;

	}

	// See Section 4. Analytic Spectral Integration, A Practical Extension to Microfacet Theory for the Modeling of Varying Iridescence, https://hal.archives-ouvertes.fr/hal-01518344/document
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {

		vec3 I;

		// Force iridescenceIor -> outsideIOR when thinFilmThickness -> 0.0
		float iridescenceIor = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );

		// Evaluate the cosTheta on the base layer (Snell law)
		float sinTheta2Sq = square( outsideIOR / iridescenceIor ) * ( 1.0 - square( cosTheta1 ) );

		// Handle TIR:
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {

			return vec3( 1.0 );

		}

		float cosTheta2 = sqrt( cosTheta2Sq );

		// First interface
		float R0 = iorToFresnel0( iridescenceIor, outsideIOR );
		float R12 = schlickFresnel( cosTheta1, R0 );
		float R21 = R12;
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIor < outsideIOR ) {

			phi12 = PI;

		}

		float phi21 = PI - phi12;

		// Second interface
		vec3 baseIOR = fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) ); // guard against 1.0
		vec3 R1 = iorToFresnel0( baseIOR, iridescenceIor );
		vec3 R23 = schlickFresnel( cosTheta2, R1 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[0] < iridescenceIor ) {

			phi23[ 0 ] = PI;

		}

		if ( baseIOR[1] < iridescenceIor ) {

			phi23[ 1 ] = PI;

		}

		if ( baseIOR[2] < iridescenceIor ) {

			phi23[ 2 ] = PI;

		}

		// Phase shift
		float OPD = 2.0 * iridescenceIor * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;

		// Compound terms
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = square( T121 ) * R23 / ( vec3( 1.0 ) - R123 );

		// Reflectance term for m = 0 (DC term amplitude)
		vec3 C0 = R12 + Rs;
		I = C0;

		// Reflectance term for m > 0 (pairs of diracs)
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {

			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;

		}

		// Since out of gamut colors might be produced, negative color values are clamped to 0.
		return max( I, vec3( 0.0 ) );

	}

`});var Ec,Cc=A(()=>{Ec=`

	// See equation (2) in http://www.aconty.com/pdf/s2017_pbs_imageworks_sheen.pdf
	float velvetD( float cosThetaH, float roughness ) {

		float alpha = max( roughness, 0.07 );
		alpha = alpha * alpha;

		float invAlpha = 1.0 / alpha;

		float sqrCosThetaH = cosThetaH * cosThetaH;
		float sinThetaH = max( 1.0 - sqrCosThetaH, 0.001 );

		return ( 2.0 + invAlpha ) * pow( sinThetaH, 0.5 * invAlpha ) / ( 2.0 * PI );

	}

	float velvetParamsInterpolate( int i, float oneMinusAlphaSquared ) {

		const float p0[5] = float[5]( 25.3245, 3.32435, 0.16801, -1.27393, -4.85967 );
		const float p1[5] = float[5]( 21.5473, 3.82987, 0.19823, -1.97760, -4.32054 );

		return mix( p1[i], p0[i], oneMinusAlphaSquared );

	}

	float velvetL( float x, float alpha ) {

		float oneMinusAlpha = 1.0 - alpha;
		float oneMinusAlphaSquared = oneMinusAlpha * oneMinusAlpha;

		float a = velvetParamsInterpolate( 0, oneMinusAlphaSquared );
		float b = velvetParamsInterpolate( 1, oneMinusAlphaSquared );
		float c = velvetParamsInterpolate( 2, oneMinusAlphaSquared );
		float d = velvetParamsInterpolate( 3, oneMinusAlphaSquared );
		float e = velvetParamsInterpolate( 4, oneMinusAlphaSquared );

		return a / ( 1.0 + b * pow( abs( x ), c ) ) + d * x + e;

	}

	// See equation (3) in http://www.aconty.com/pdf/s2017_pbs_imageworks_sheen.pdf
	float velvetLambda( float cosTheta, float alpha ) {

		return abs( cosTheta ) < 0.5 ? exp( velvetL( cosTheta, alpha ) ) : exp( 2.0 * velvetL( 0.5, alpha ) - velvetL( 1.0 - cosTheta, alpha ) );

	}

	// See Section 3, Shadowing Term, in http://www.aconty.com/pdf/s2017_pbs_imageworks_sheen.pdf
	float velvetG( float cosThetaO, float cosThetaI, float roughness ) {

		float alpha = max( roughness, 0.07 );
		alpha = alpha * alpha;

		return 1.0 / ( 1.0 + velvetLambda( cosThetaO, alpha ) + velvetLambda( cosThetaI, alpha ) );

	}

	float directionalAlbedoSheen( float cosTheta, float alpha ) {

		cosTheta = saturate( cosTheta );

		float c = 1.0 - cosTheta;
		float c3 = c * c * c;

		return 0.65584461 * c3 + 1.0 / ( 4.16526551 + exp( -7.97291361 * sqrt( alpha ) + 6.33516894 ) );

	}

	float sheenAlbedoScaling( vec3 wo, vec3 wi, SurfaceRecord surf ) {

		float alpha = max( surf.sheenRoughness, 0.07 );
		alpha = alpha * alpha;

		float maxSheenColor = max( max( surf.sheenColor.r, surf.sheenColor.g ), surf.sheenColor.b );

		float eWo = directionalAlbedoSheen( saturateCos( wo.z ), alpha );
		float eWi = directionalAlbedoSheen( saturateCos( wi.z ), alpha );

		return min( 1.0 - maxSheenColor * eWo, 1.0 - maxSheenColor * eWi );

	}

	// See Section 5, Layering, in http://www.aconty.com/pdf/s2017_pbs_imageworks_sheen.pdf
	float sheenAlbedoScaling( vec3 wo, SurfaceRecord surf ) {

		float alpha = max( surf.sheenRoughness, 0.07 );
		alpha = alpha * alpha;

		float maxSheenColor = max( max( surf.sheenColor.r, surf.sheenColor.g ), surf.sheenColor.b );

		float eWo = directionalAlbedoSheen( saturateCos( wo.z ), alpha );

		return 1.0 - maxSheenColor * eWo;

	}

`});var Dc=A(()=>{_c();Mc();Pc();Rc();Cc()});var Fc,Bc=A(()=>{Fc=`

#ifndef FOG_CHECK_ITERATIONS
#define FOG_CHECK_ITERATIONS 30
#endif

// returns whether the given material is a fog material or not
bool isMaterialFogVolume( sampler2D materials, uint materialIndex ) {

	uint i = materialIndex * uint( MATERIAL_PIXELS );
	vec4 s14 = texelFetch1D( materials, i + 14u );
	return bool( int( s14.b ) & 4 );

}

// returns true if we're within the first fog volume we hit
bool bvhIntersectFogVolumeHit(
	vec3 rayOrigin, vec3 rayDirection,
	usampler2D materialIndexAttribute, sampler2D materials,
	inout Material material
) {

	material.fogVolume = false;

	for ( int i = 0; i < FOG_CHECK_ITERATIONS; i ++ ) {

		// find nearest hit
		uvec4 faceIndices = uvec4( 0u );
		vec3 faceNormal = vec3( 0.0, 0.0, 1.0 );
		vec3 barycoord = vec3( 0.0 );
		float side = 1.0;
		float dist = 0.0;
		bool hit = bvhIntersectFirstHit( bvh, rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist );
		if ( hit ) {

			// if it's a fog volume return whether we hit the front or back face
			uint materialIndex = uTexelFetch1D( materialIndexAttribute, faceIndices.x ).r;
			if ( isMaterialFogVolume( materials, materialIndex ) ) {

				material = readMaterialInfo( materials, materialIndex );
				return side == - 1.0;

			} else {

				// move the ray forward
				rayOrigin = stepRayOrigin( rayOrigin, rayDirection, - faceNormal, dist );

			}

		} else {

			return false;

		}

	}

	return false;

}

`});var Nc=A(()=>{});var Oc=A(()=>{Bc();Nc()});var Lc,zc=A(()=>{Lc=`

	// step through multiple surface hits and accumulate color attenuation based on transmissive surfaces
	// returns true if a solid surface was hit
	bool attenuateHit(
		RenderState state,
		Ray ray, float rayDist,
		out vec3 color
	) {

		// store the original bounce index so we can reset it after
		uint originalBounceIndex = sobolBounceIndex;

		int traversals = state.traversals;
		int transmissiveTraversals = state.transmissiveTraversals;
		bool isShadowRay = state.isShadowRay;
		Material fogMaterial = state.fogMaterial;

		vec3 startPoint = ray.origin;

		// hit results
		SurfaceHit surfaceHit;

		color = vec3( 1.0 );

		bool result = true;
		for ( int i = 0; i < traversals; i ++ ) {

			sobolBounceIndex ++;

			int hitType = traceScene( ray, fogMaterial, surfaceHit );

			if ( hitType == FOG_HIT ) {

				result = true;
				break;

			} else if ( hitType == SURFACE_HIT ) {

				float totalDist = distance( startPoint, ray.origin + ray.direction * surfaceHit.dist );
				if ( totalDist > rayDist ) {

					result = false;
					break;

				}

				// TODO: attenuate the contribution based on the PDF of the resulting ray including refraction values
				// Should be able to work using the material BSDF functions which will take into account specularity, etc.
				// TODO: should we account for emissive surfaces here?

				uint materialIndex = uTexelFetch1D( materialIndexAttribute, surfaceHit.faceIndices.x ).r;
				Material material = readMaterialInfo( materials, materialIndex );

				// adjust the ray to the new surface
				bool isEntering = surfaceHit.side == 1.0;
				ray.origin = stepRayOrigin( ray.origin, ray.direction, - surfaceHit.faceNormal, surfaceHit.dist );

				#if FEATURE_FOG

				if ( material.fogVolume ) {

					fogMaterial = material;
					fogMaterial.fogVolume = surfaceHit.side == 1.0;
					i -= sign( transmissiveTraversals );
					transmissiveTraversals --;
					continue;

				}

				#endif

				if ( ! material.castShadow && isShadowRay ) {

					continue;

				}

				vec2 uv = textureSampleBarycoord( attributesArray, ATTR_UV, surfaceHit.barycoord, surfaceHit.faceIndices.xyz ).xy;
				vec4 vertexColor = textureSampleBarycoord( attributesArray, ATTR_COLOR, surfaceHit.barycoord, surfaceHit.faceIndices.xyz );

				// albedo
				vec4 albedo = vec4( material.color, material.opacity );
				if ( material.map != - 1 ) {

					vec3 uvPrime = material.mapTransform * vec3( uv, 1 );
					albedo *= texture2D( textures, vec3( uvPrime.xy, material.map ) );

				}

				if ( material.vertexColors ) {

					albedo *= vertexColor;

				}

				// alphaMap
				if ( material.alphaMap != - 1 ) {

					vec3 uvPrime = material.alphaMapTransform * vec3( uv, 1 );
					albedo.a *= texture2D( textures, vec3( uvPrime.xy, material.alphaMap ) ).x;

				}

				// transmission
				float transmission = material.transmission;
				if ( material.transmissionMap != - 1 ) {

					vec3 uvPrime = material.transmissionMapTransform * vec3( uv, 1 );
					transmission *= texture2D( textures, vec3( uvPrime.xy, material.transmissionMap ) ).r;

				}

				// metalness
				float metalness = material.metalness;
				if ( material.metalnessMap != - 1 ) {

					vec3 uvPrime = material.metalnessMapTransform * vec3( uv, 1 );
					metalness *= texture2D( textures, vec3( uvPrime.xy, material.metalnessMap ) ).b;

				}

				float alphaTest = material.alphaTest;
				bool useAlphaTest = alphaTest != 0.0;
				float transmissionFactor = ( 1.0 - metalness ) * transmission;
				if (
					transmissionFactor < rand( 9 ) && ! (
						// material sidedness
						material.side != 0.0 && surfaceHit.side == material.side

						// alpha test
						|| useAlphaTest && albedo.a < alphaTest

						// opacity
						|| material.transparent && ! useAlphaTest && albedo.a < rand( 10 )
					)
				) {

					result = true;
					break;

				}

				if ( surfaceHit.side == 1.0 && isEntering ) {

					// only attenuate by surface color on the way in
					color *= mix( vec3( 1.0 ), albedo.rgb, transmissionFactor );

				} else if ( surfaceHit.side == - 1.0 ) {

					// attenuate by medium once we hit the opposite side of the model
					color *= transmissionAttenuation( surfaceHit.dist, material.attenuationColor, material.attenuationDistance );

				}

				bool isTransmissiveRay = dot( ray.direction, surfaceHit.faceNormal * surfaceHit.side ) < 0.0;
				if ( ( isTransmissiveRay || isEntering ) && transmissiveTraversals > 0 ) {

					i -= sign( transmissiveTraversals );
					transmissiveTraversals --;

				}

			} else {

				result = false;
				break;

			}

		}

		// reset the bounce index
		sobolBounceIndex = originalBounceIndex;
		return result;

	}

`});var Uc,kc=A(()=>{Uc=`

	vec3 ndcToRayOrigin( vec2 coord ) {

		vec4 rayOrigin4 = cameraWorldMatrix * invProjectionMatrix * vec4( coord, - 1.0, 1.0 );
		return rayOrigin4.xyz / rayOrigin4.w;
	}

	Ray getCameraRay() {

		vec2 ssd = vec2( 1.0 ) / resolution;

		// Jitter the camera ray by finding a uv coordinate at a random sample
		// around this pixel's UV coordinate for AA
		vec2 ruv = rand2( 0 );
		vec2 jitteredUv = vUv + vec2( tentFilter( ruv.x ) * ssd.x, tentFilter( ruv.y ) * ssd.y );
		Ray ray;

		#if CAMERA_TYPE == 2

			// Equirectangular projection
			vec4 rayDirection4 = vec4( equirectUvToDirection( jitteredUv ), 0.0 );
			vec4 rayOrigin4 = vec4( 0.0, 0.0, 0.0, 1.0 );

			rayDirection4 = cameraWorldMatrix * rayDirection4;
			rayOrigin4 = cameraWorldMatrix * rayOrigin4;

			ray.direction = normalize( rayDirection4.xyz );
			ray.origin = rayOrigin4.xyz / rayOrigin4.w;

		#else

			// get [- 1, 1] normalized device coordinates
			vec2 ndc = 2.0 * jitteredUv - vec2( 1.0 );
			ray.origin = ndcToRayOrigin( ndc );

			#if CAMERA_TYPE == 1

				// Orthographic projection
				ray.direction = ( cameraWorldMatrix * vec4( 0.0, 0.0, - 1.0, 0.0 ) ).xyz;
				ray.direction = normalize( ray.direction );

			#else

				// Perspective projection
				ray.direction = normalize( mat3( cameraWorldMatrix ) * ( invProjectionMatrix * vec4( ndc, 0.0, 1.0 ) ).xyz );

			#endif

		#endif

		#if FEATURE_DOF
		{

			// depth of field
			vec3 focalPoint = ray.origin + normalize( ray.direction ) * physicalCamera.focusDistance;

			// get the aperture sample
			// if blades === 0 then we assume a circle
			vec3 shapeUVW= rand3( 1 );
			int blades = physicalCamera.apertureBlades;
			float anamorphicRatio = physicalCamera.anamorphicRatio;
			vec2 apertureSample = sampleAperture( blades, shapeUVW );
			apertureSample *= physicalCamera.bokehSize * 0.5 * 1e-3;

			// rotate the aperture shape
			apertureSample =
				rotateVector( apertureSample, physicalCamera.apertureRotation ) *
				saturate( vec2( anamorphicRatio, 1.0 / anamorphicRatio ) );

			// create the new ray
			ray.origin += ( cameraWorldMatrix * vec4( apertureSample, 0.0, 0.0 ) ).xyz;
			ray.direction = focalPoint - ray.origin;

		}
		#endif

		ray.direction = normalize( ray.direction );

		return ray;

	}

`});var Vc,Hc=A(()=>{Vc=`

	vec3 directLightContribution( vec3 worldWo, SurfaceRecord surf, RenderState state, vec3 rayOrigin ) {

		vec3 result = vec3( 0.0 );

		// uniformly pick a light or environment map
		if( lightsDenom != 0.0 && rand( 5 ) < float( lights.count ) / lightsDenom ) {

			// sample a light or environment
			LightRecord lightRec = randomLightSample( lights.tex, iesProfiles, lights.count, rayOrigin, rand3( 6 ) );

			bool isSampleBelowSurface = ! surf.volumeParticle && dot( surf.faceNormal, lightRec.direction ) < 0.0;
			if ( isSampleBelowSurface ) {

				lightRec.pdf = 0.0;

			}

			// check if a ray could even reach the light area
			Ray lightRay;
			lightRay.origin = rayOrigin;
			lightRay.direction = lightRec.direction;
			vec3 attenuatedColor;
			if (
				lightRec.pdf > 0.0 &&
				isDirectionValid( lightRec.direction, surf.normal, surf.faceNormal ) &&
				! attenuateHit( state, lightRay, lightRec.dist, attenuatedColor )
			) {

				// get the material pdf
				vec3 sampleColor;
				float lightMaterialPdf = bsdfResult( worldWo, lightRec.direction, surf, sampleColor );
				bool isValidSampleColor = all( greaterThanEqual( sampleColor, vec3( 0.0 ) ) );
				if ( lightMaterialPdf > 0.0 && isValidSampleColor ) {

					// weight the direct light contribution
					float lightPdf = lightRec.pdf / lightsDenom;
					float misWeight = lightRec.type == SPOT_LIGHT_TYPE || lightRec.type == DIR_LIGHT_TYPE || lightRec.type == POINT_LIGHT_TYPE ? 1.0 : misHeuristic( lightPdf, lightMaterialPdf );
					result = attenuatedColor * lightRec.emission * state.throughputColor * sampleColor * misWeight / lightPdf;

				}

			}

		} else if ( envMapInfo.totalSum != 0.0 && environmentIntensity != 0.0 ) {

			// find a sample in the environment map to include in the contribution
			vec3 envColor, envDirection;
			float envPdf = sampleEquirectProbability( rand2( 7 ), envColor, envDirection );
			envDirection = invEnvRotation3x3 * envDirection;

			// this env sampling is not set up for transmissive sampling and yields overly bright
			// results so we ignore the sample in this case.
			// TODO: this should be improved but how? The env samples could traverse a few layers?
			bool isSampleBelowSurface = ! surf.volumeParticle && dot( surf.faceNormal, envDirection ) < 0.0;
			if ( isSampleBelowSurface ) {

				envPdf = 0.0;

			}

			// check if a ray could even reach the surface
			Ray envRay;
			envRay.origin = rayOrigin;
			envRay.direction = envDirection;
			vec3 attenuatedColor;
			if (
				envPdf > 0.0 &&
				isDirectionValid( envDirection, surf.normal, surf.faceNormal ) &&
				! attenuateHit( state, envRay, INFINITY, attenuatedColor )
			) {

				// get the material pdf
				vec3 sampleColor;
				float envMaterialPdf = bsdfResult( worldWo, envDirection, surf, sampleColor );
				bool isValidSampleColor = all( greaterThanEqual( sampleColor, vec3( 0.0 ) ) );
				if ( envMaterialPdf > 0.0 && isValidSampleColor ) {

					// weight the direct light contribution
					envPdf /= lightsDenom;
					float misWeight = misHeuristic( envPdf, envMaterialPdf );
					result = attenuatedColor * environmentIntensity * envColor * state.throughputColor * sampleColor * misWeight / envPdf;

				}

			}

		}

		// Function changed to have a single return statement to potentially help with crashes on Mac OS.
		// See issue #470
		return result;

	}

`});var Wc,Gc=A(()=>{Wc=`

	#define SKIP_SURFACE 0
	#define HIT_SURFACE 1
	int getSurfaceRecord(
		Material material, SurfaceHit surfaceHit, sampler2DArray attributesArray,
		float accumulatedRoughness,
		inout SurfaceRecord surf
	) {

		if ( material.fogVolume ) {

			vec3 normal = vec3( 0, 0, 1 );

			SurfaceRecord fogSurface;
			fogSurface.volumeParticle = true;
			fogSurface.color = material.color;
			fogSurface.emission = material.emissiveIntensity * material.emissive;
			fogSurface.normal = normal;
			fogSurface.faceNormal = normal;
			fogSurface.clearcoatNormal = normal;

			surf = fogSurface;
			return HIT_SURFACE;

		}

		// uv coord for textures
		vec2 uv = textureSampleBarycoord( attributesArray, ATTR_UV, surfaceHit.barycoord, surfaceHit.faceIndices.xyz ).xy;
		vec4 vertexColor = textureSampleBarycoord( attributesArray, ATTR_COLOR, surfaceHit.barycoord, surfaceHit.faceIndices.xyz );

		// albedo
		vec4 albedo = vec4( material.color, material.opacity );
		if ( material.map != - 1 ) {

			vec3 uvPrime = material.mapTransform * vec3( uv, 1 );
			albedo *= texture2D( textures, vec3( uvPrime.xy, material.map ) );

		}

		if ( material.vertexColors ) {

			albedo *= vertexColor;

		}

		// alphaMap
		if ( material.alphaMap != - 1 ) {

			vec3 uvPrime = material.alphaMapTransform * vec3( uv, 1 );
			albedo.a *= texture2D( textures, vec3( uvPrime.xy, material.alphaMap ) ).x;

		}

		// possibly skip this sample if it's transparent, alpha test is enabled, or we hit the wrong material side
		// and it's single sided.
		// - alpha test is disabled when it === 0
		// - the material sidedness test is complicated because we want light to pass through the back side but still
		// be able to see the front side. This boolean checks if the side we hit is the front side on the first ray
		// and we're rendering the other then we skip it. Do the opposite on subsequent bounces to get incoming light.
		float alphaTest = material.alphaTest;
		bool useAlphaTest = alphaTest != 0.0;
		if (
			// material sidedness
			material.side != 0.0 && surfaceHit.side != material.side

			// alpha test
			|| useAlphaTest && albedo.a < alphaTest

			// opacity
			|| material.transparent && ! useAlphaTest && albedo.a < rand( 3 )
		) {

			return SKIP_SURFACE;

		}

		// fetch the interpolated smooth normal
		vec3 normal = normalize( textureSampleBarycoord(
			attributesArray,
			ATTR_NORMAL,
			surfaceHit.barycoord,
			surfaceHit.faceIndices.xyz
		).xyz );

		// roughness
		float roughness = material.roughness;
		if ( material.roughnessMap != - 1 ) {

			vec3 uvPrime = material.roughnessMapTransform * vec3( uv, 1 );
			roughness *= texture2D( textures, vec3( uvPrime.xy, material.roughnessMap ) ).g;

		}

		// metalness
		float metalness = material.metalness;
		if ( material.metalnessMap != - 1 ) {

			vec3 uvPrime = material.metalnessMapTransform * vec3( uv, 1 );
			metalness *= texture2D( textures, vec3( uvPrime.xy, material.metalnessMap ) ).b;

		}

		// emission
		vec3 emission = material.emissiveIntensity * material.emissive;
		if ( material.emissiveMap != - 1 ) {

			vec3 uvPrime = material.emissiveMapTransform * vec3( uv, 1 );
			emission *= texture2D( textures, vec3( uvPrime.xy, material.emissiveMap ) ).xyz;

		}

		// transmission
		float transmission = material.transmission;
		if ( material.transmissionMap != - 1 ) {

			vec3 uvPrime = material.transmissionMapTransform * vec3( uv, 1 );
			transmission *= texture2D( textures, vec3( uvPrime.xy, material.transmissionMap ) ).r;

		}

		// normal
		if ( material.flatShading ) {

			// if we're rendering a flat shaded object then use the face normals - the face normal
			// is provided based on the side the ray hits the mesh so flip it to align with the
			// interpolated vertex normals.
			normal = surfaceHit.faceNormal * surfaceHit.side;

		}

		vec3 baseNormal = normal;
		if ( material.normalMap != - 1 ) {

			vec4 tangentSample = textureSampleBarycoord(
				attributesArray,
				ATTR_TANGENT,
				surfaceHit.barycoord,
				surfaceHit.faceIndices.xyz
			);

			// some provided tangents can be malformed (0, 0, 0) causing the normal to be degenerate
			// resulting in NaNs and slow path tracing.
			if ( length( tangentSample.xyz ) > 0.0 ) {

				vec3 tangent = normalize( tangentSample.xyz );
				vec3 bitangent = normalize( cross( normal, tangent ) * tangentSample.w );
				mat3 vTBN = mat3( tangent, bitangent, normal );

				vec3 uvPrime = material.normalMapTransform * vec3( uv, 1 );
				vec3 texNormal = texture2D( textures, vec3( uvPrime.xy, material.normalMap ) ).xyz * 2.0 - 1.0;
				texNormal.xy *= material.normalScale;
				normal = vTBN * texNormal;

			}

		}

		normal *= surfaceHit.side;

		// clearcoat
		float clearcoat = material.clearcoat;
		if ( material.clearcoatMap != - 1 ) {

			vec3 uvPrime = material.clearcoatMapTransform * vec3( uv, 1 );
			clearcoat *= texture2D( textures, vec3( uvPrime.xy, material.clearcoatMap ) ).r;

		}

		// clearcoatRoughness
		float clearcoatRoughness = material.clearcoatRoughness;
		if ( material.clearcoatRoughnessMap != - 1 ) {

			vec3 uvPrime = material.clearcoatRoughnessMapTransform * vec3( uv, 1 );
			clearcoatRoughness *= texture2D( textures, vec3( uvPrime.xy, material.clearcoatRoughnessMap ) ).g;

		}

		// clearcoatNormal
		vec3 clearcoatNormal = baseNormal;
		if ( material.clearcoatNormalMap != - 1 ) {

			vec4 tangentSample = textureSampleBarycoord(
				attributesArray,
				ATTR_TANGENT,
				surfaceHit.barycoord,
				surfaceHit.faceIndices.xyz
			);

			// some provided tangents can be malformed (0, 0, 0) causing the normal to be degenerate
			// resulting in NaNs and slow path tracing.
			if ( length( tangentSample.xyz ) > 0.0 ) {

				vec3 tangent = normalize( tangentSample.xyz );
				vec3 bitangent = normalize( cross( clearcoatNormal, tangent ) * tangentSample.w );
				mat3 vTBN = mat3( tangent, bitangent, clearcoatNormal );

				vec3 uvPrime = material.clearcoatNormalMapTransform * vec3( uv, 1 );
				vec3 texNormal = texture2D( textures, vec3( uvPrime.xy, material.clearcoatNormalMap ) ).xyz * 2.0 - 1.0;
				texNormal.xy *= material.clearcoatNormalScale;
				clearcoatNormal = vTBN * texNormal;

			}

		}

		clearcoatNormal *= surfaceHit.side;

		// sheenColor
		vec3 sheenColor = material.sheenColor;
		if ( material.sheenColorMap != - 1 ) {

			vec3 uvPrime = material.sheenColorMapTransform * vec3( uv, 1 );
			sheenColor *= texture2D( textures, vec3( uvPrime.xy, material.sheenColorMap ) ).rgb;

		}

		// sheenRoughness
		float sheenRoughness = material.sheenRoughness;
		if ( material.sheenRoughnessMap != - 1 ) {

			vec3 uvPrime = material.sheenRoughnessMapTransform * vec3( uv, 1 );
			sheenRoughness *= texture2D( textures, vec3( uvPrime.xy, material.sheenRoughnessMap ) ).a;

		}

		// iridescence
		float iridescence = material.iridescence;
		if ( material.iridescenceMap != - 1 ) {

			vec3 uvPrime = material.iridescenceMapTransform * vec3( uv, 1 );
			iridescence *= texture2D( textures, vec3( uvPrime.xy, material.iridescenceMap ) ).r;

		}

		// iridescence thickness
		float iridescenceThickness = material.iridescenceThicknessMaximum;
		if ( material.iridescenceThicknessMap != - 1 ) {

			vec3 uvPrime = material.iridescenceThicknessMapTransform * vec3( uv, 1 );
			float iridescenceThicknessSampled = texture2D( textures, vec3( uvPrime.xy, material.iridescenceThicknessMap ) ).g;
			iridescenceThickness = mix( material.iridescenceThicknessMinimum, material.iridescenceThicknessMaximum, iridescenceThicknessSampled );

		}

		iridescence = iridescenceThickness == 0.0 ? 0.0 : iridescence;

		// specular color
		vec3 specularColor = material.specularColor;
		if ( material.specularColorMap != - 1 ) {

			vec3 uvPrime = material.specularColorMapTransform * vec3( uv, 1 );
			specularColor *= texture2D( textures, vec3( uvPrime.xy, material.specularColorMap ) ).rgb;

		}

		// specular intensity
		float specularIntensity = material.specularIntensity;
		if ( material.specularIntensityMap != - 1 ) {

			vec3 uvPrime = material.specularIntensityMapTransform * vec3( uv, 1 );
			specularIntensity *= texture2D( textures, vec3( uvPrime.xy, material.specularIntensityMap ) ).a;

		}

		surf.volumeParticle = false;

		surf.faceNormal = surfaceHit.faceNormal;
		surf.normal = normal;

		surf.metalness = metalness;
		surf.color = albedo.rgb;
		surf.emission = emission;

		surf.ior = material.ior;
		surf.transmission = transmission;
		surf.thinFilm = material.thinFilm;
		surf.attenuationColor = material.attenuationColor;
		surf.attenuationDistance = material.attenuationDistance;

		surf.clearcoatNormal = clearcoatNormal;
		surf.clearcoat = clearcoat;

		surf.sheen = material.sheen;
		surf.sheenColor = sheenColor;

		surf.iridescence = iridescence;
		surf.iridescenceIor = material.iridescenceIor;
		surf.iridescenceThickness = iridescenceThickness;

		surf.specularColor = specularColor;
		surf.specularIntensity = specularIntensity;

		// apply perceptual roughness factor from gltf. sheen perceptual roughness is
		// applied by its brdf function
		// https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html#microfacet-surfaces
		surf.roughness = roughness * roughness;
		surf.clearcoatRoughness = clearcoatRoughness * clearcoatRoughness;
		surf.sheenRoughness = sheenRoughness;

		// frontFace is used to determine transmissive properties and PDF. If no transmission is used
		// then we can just always assume this is a front face.
		surf.frontFace = surfaceHit.side == 1.0 || transmission == 0.0;
		surf.eta = material.thinFilm || surf.frontFace ? 1.0 / material.ior : material.ior;
		surf.f0 = iorRatioToF0( surf.eta );

		// Compute the filtered roughness value to use during specular reflection computations.
		// The accumulated roughness value is scaled by a user setting and a "magic value" of 5.0.
		// If we're exiting something transmissive then scale the factor down significantly so we can retain
		// sharp internal reflections
		surf.filteredRoughness = applyFilteredGlossy( surf.roughness, accumulatedRoughness );
		surf.filteredClearcoatRoughness = applyFilteredGlossy( surf.clearcoatRoughness, accumulatedRoughness );

		// get the normal frames
		surf.normalBasis = getBasisFromNormal( surf.normal );
		surf.normalInvBasis = inverse( surf.normalBasis );

		surf.clearcoatBasis = getBasisFromNormal( surf.clearcoatNormal );
		surf.clearcoatInvBasis = inverse( surf.clearcoatBasis );

		return HIT_SURFACE;

	}
`});var qc,jc=A(()=>{qc=`

	struct Ray {

		vec3 origin;
		vec3 direction;

	};

	struct SurfaceHit {

		uvec4 faceIndices;
		vec3 barycoord;
		vec3 faceNormal;
		float side;
		float dist;

	};

	struct RenderState {

		bool firstRay;
		bool transmissiveRay;
		bool isShadowRay;
		float accumulatedRoughness;
		int transmissiveTraversals;
		int traversals;
		uint depth;
		vec3 throughputColor;
		Material fogMaterial;

	};

	RenderState initRenderState() {

		RenderState result;
		result.firstRay = true;
		result.transmissiveRay = true;
		result.isShadowRay = false;
		result.accumulatedRoughness = 0.0;
		result.transmissiveTraversals = 0;
		result.traversals = 0;
		result.throughputColor = vec3( 1.0 );
		result.depth = 0u;
		result.fogMaterial.fogVolume = false;
		return result;

	}

`});var Yc,Xc=A(()=>{Yc=`

	#define NO_HIT 0
	#define SURFACE_HIT 1
	#define LIGHT_HIT 2
	#define FOG_HIT 3

	// Passing the global variable 'lights' into this function caused shader program errors.
	// So global variables like 'lights' and 'bvh' were moved out of the function parameters.
	// For more information, refer to: https://github.com/gkjohnson/three-gpu-pathtracer/pull/457
	int traceScene(
		Ray ray, Material fogMaterial, inout SurfaceHit surfaceHit
	) {

		int result = NO_HIT;
		bool hit = bvhIntersectFirstHit( bvh, ray.origin, ray.direction, surfaceHit.faceIndices, surfaceHit.faceNormal, surfaceHit.barycoord, surfaceHit.side, surfaceHit.dist );

		#if FEATURE_FOG

		if ( fogMaterial.fogVolume ) {

			// offset the distance so we don't run into issues with particles on the same surface
			// as other objects
			float particleDist = intersectFogVolume( fogMaterial, rand( 1 ) );
			if ( particleDist + RAY_OFFSET < surfaceHit.dist ) {

				surfaceHit.side = 1.0;
				surfaceHit.faceNormal = normalize( - ray.direction );
				surfaceHit.dist = particleDist;
				return FOG_HIT;

			}

		}

		#endif

		if ( hit ) {

			result = SURFACE_HIT;

		}

		return result;

	}

`});var $c=A(()=>{zc();kc();Hc();Gc();jc();Xc()});var Jr,ws=A(()=>{N();Cr();br();xl();Tl();Sl();Pl();Dl();Bl();Ll();Wl();ec();ac();bs();Tc();Dc();Oc();$c();Jr=class extends ot{onBeforeRender(){this.setDefine("FEATURE_DOF",this.physicalCamera.bokehSize===0?0:1),this.setDefine("FEATURE_BACKGROUND_MAP",this.backgroundMap?1:0),this.setDefine("FEATURE_FOG",this.materials.features.isUsed("FOG")?1:0)}constructor(e){super({transparent:!0,depthWrite:!1,defines:{FEATURE_MIS:1,FEATURE_RUSSIAN_ROULETTE:1,FEATURE_DOF:1,FEATURE_BACKGROUND_MAP:0,FEATURE_FOG:1,RANDOM_TYPE:2,CAMERA_TYPE:0,DEBUG_MODE:0,ATTR_NORMAL:0,ATTR_TANGENT:1,ATTR_UV:2,ATTR_COLOR:3,MATERIAL_PIXELS:jr},uniforms:{resolution:{value:new L},opacity:{value:1},bounces:{value:10},transmissiveBounces:{value:10},filterGlossyFactor:{value:0},physicalCamera:{value:new zr},cameraWorldMatrix:{value:new G},invProjectionMatrix:{value:new G},bvh:{value:new yr},attributesArray:{value:new Wr},materialIndexAttribute:{value:new Lt},materials:{value:new qr},textures:{value:new vi().texture},lights:{value:new Vr},iesProfiles:{value:new vi(360,180,{type:Q,wrapS:Pe,wrapT:Pe}).texture},environmentIntensity:{value:1},environmentRotation:{value:new G},envMapInfo:{value:new kr},backgroundBlur:{value:0},backgroundMap:{value:null},backgroundAlpha:{value:1},backgroundIntensity:{value:1},backgroundRotation:{value:new G},seed:{value:0},sobolTexture:{value:null},stratifiedTexture:{value:new $r},stratifiedOffsetTexture:{value:new Zr(64,1)}},vertexShader:`

				varying vec2 vUv;
				void main() {

					vec4 mvPosition = vec4( position, 1.0 );
					mvPosition = modelViewMatrix * mvPosition;
					gl_Position = projectionMatrix * mvPosition;

					vUv = uv;

				}

			`,fragmentShader:`
				#define RAY_OFFSET 1e-4
				#define INFINITY 1e20

				precision highp isampler2D;
				precision highp usampler2D;
				precision highp sampler2DArray;
				vec4 envMapTexelToLinear( vec4 a ) { return a; }
				#include <common>

				// bvh intersection
				${dt.common_functions}
				${dt.bvh_struct_definitions}
				${dt.bvh_ray_functions}

				// uniform structs
				${Gl}
				${Xl}
				${jl}
				${Ql}
				${Kl}

				// random
				#if RANDOM_TYPE == 2 	// Stratified List

					${yc}

				#elif RANDOM_TYPE == 1 	// Sobol

					${Ts}
					${Nr}
					${gl}

					#define rand(v) sobol(v)
					#define rand2(v) sobol2(v)
					#define rand3(v) sobol3(v)
					#define rand4(v) sobol4(v)

				#else 					// PCG

				${Ts}

					// Using the sobol functions seems to break the the compiler on MacOS
					// - specifically the "sobolReverseBits" function.
					uint sobolPixelIndex = 0u;
					uint sobolPathIndex = 0u;
					uint sobolBounceIndex = 0u;

					#define rand(v) pcgRand()
					#define rand2(v) pcgRand2()
					#define rand3(v) pcgRand3()
					#define rand4(v) pcgRand4()

				#endif

				// common
				${dc}
				${lc}
				${Kr}
				${uc}
				${hc}

				// environment
				uniform EquirectHdrInfo envMapInfo;
				uniform mat4 environmentRotation;
				uniform float environmentIntensity;

				// lighting
				uniform sampler2DArray iesProfiles;
				uniform LightsInfo lights;

				// background
				uniform float backgroundBlur;
				uniform float backgroundAlpha;
				#if FEATURE_BACKGROUND_MAP

				uniform sampler2D backgroundMap;
				uniform mat4 backgroundRotation;
				uniform float backgroundIntensity;

				#endif

				// camera
				uniform mat4 cameraWorldMatrix;
				uniform mat4 invProjectionMatrix;
				#if FEATURE_DOF

				uniform PhysicalCamera physicalCamera;

				#endif

				// geometry
				uniform sampler2DArray attributesArray;
				uniform usampler2D materialIndexAttribute;
				uniform sampler2D materials;
				uniform sampler2DArray textures;
				uniform BVH bvh;

				// path tracer
				uniform int bounces;
				uniform int transmissiveBounces;
				uniform float filterGlossyFactor;
				uniform int seed;

				// image
				uniform vec2 resolution;
				uniform float opacity;

				varying vec2 vUv;

				// globals
				mat3 envRotation3x3;
				mat3 invEnvRotation3x3;
				float lightsDenom;

				// sampling
				${sc}
				${tc}
				${rc}

				${Fc}
				${Ac}
				${Ec}
				${Ic}
				${Sc}
				${wc}

				float applyFilteredGlossy( float roughness, float accumulatedRoughness ) {

					return clamp(
						max(
							roughness,
							accumulatedRoughness * filterGlossyFactor * 5.0 ),
						0.0,
						1.0
					);

				}

				vec3 sampleBackground( vec3 direction, vec2 uv ) {

					vec3 sampleDir = sampleHemisphere( direction, uv ) * 0.5 * backgroundBlur;

					#if FEATURE_BACKGROUND_MAP

					sampleDir = normalize( mat3( backgroundRotation ) * direction + sampleDir );
					return backgroundIntensity * sampleEquirectColor( backgroundMap, sampleDir );

					#else

					sampleDir = normalize( envRotation3x3 * direction + sampleDir );
					return environmentIntensity * sampleEquirectColor( envMapInfo.map, sampleDir );

					#endif

				}

				${qc}
				${Uc}
				${Yc}
				${Lc}
				${Vc}
				${Wc}

				void main() {

					// init
					rng_initialize( gl_FragCoord.xy, seed );
					sobolPixelIndex = ( uint( gl_FragCoord.x ) << 16 ) | uint( gl_FragCoord.y );
					sobolPathIndex = uint( seed );

					// get camera ray
					Ray ray = getCameraRay();

					// inverse environment rotation
					envRotation3x3 = mat3( environmentRotation );
					invEnvRotation3x3 = inverse( envRotation3x3 );
					lightsDenom =
						( environmentIntensity == 0.0 || envMapInfo.totalSum == 0.0 ) && lights.count != 0u ?
							float( lights.count ) :
							float( lights.count + 1u );

					// final color
					gl_FragColor = vec4( 0, 0, 0, 1 );

					// surface results
					SurfaceHit surfaceHit;
					ScatterRecord scatterRec;

					// path tracing state
					RenderState state = initRenderState();
					state.transmissiveTraversals = transmissiveBounces;
					#if FEATURE_FOG

					state.fogMaterial.fogVolume = bvhIntersectFogVolumeHit(
						ray.origin, - ray.direction,
						materialIndexAttribute, materials,
						state.fogMaterial
					);

					#endif

					for ( int i = 0; i < bounces; i ++ ) {

						sobolBounceIndex ++;

						state.depth ++;
						state.traversals = bounces - i;
						state.firstRay = i == 0 && state.transmissiveTraversals == transmissiveBounces;

						int hitType = traceScene( ray, state.fogMaterial, surfaceHit );

						// check if we intersect any lights and accumulate the light contribution
						// TODO: we can add support for light surface rendering in the else condition if we
						// add the ability to toggle visibility of the the light
						if ( ! state.firstRay && ! state.transmissiveRay ) {

							LightRecord lightRec;
							float lightDist = hitType == NO_HIT ? INFINITY : surfaceHit.dist;
							for ( uint i = 0u; i < lights.count; i ++ ) {

								if (
									intersectLightAtIndex( lights.tex, ray.origin, ray.direction, i, lightRec ) &&
									lightRec.dist < lightDist
								) {

									#if FEATURE_MIS

									// weight the contribution
									// NOTE: Only area lights are supported for forward sampling and can be hit
									float misWeight = misHeuristic( scatterRec.pdf, lightRec.pdf / lightsDenom );
									gl_FragColor.rgb += lightRec.emission * state.throughputColor * misWeight;

									#else

									gl_FragColor.rgb += lightRec.emission * state.throughputColor;

									#endif

								}

							}

						}

						if ( hitType == NO_HIT ) {

							if ( state.firstRay || state.transmissiveRay ) {

								gl_FragColor.rgb += sampleBackground( ray.direction, rand2( 2 ) ) * state.throughputColor;
								gl_FragColor.a = backgroundAlpha;

							} else {

								#if FEATURE_MIS

								// get the PDF of the hit envmap point
								vec3 envColor;
								float envPdf = sampleEquirect( envRotation3x3 * ray.direction, envColor );
								envPdf /= lightsDenom;

								// and weight the contribution
								float misWeight = misHeuristic( scatterRec.pdf, envPdf );
								gl_FragColor.rgb += environmentIntensity * envColor * state.throughputColor * misWeight;

								#else

								gl_FragColor.rgb +=
									environmentIntensity *
									sampleEquirectColor( envMapInfo.map, envRotation3x3 * ray.direction ) *
									state.throughputColor;

								#endif

							}
							break;

						}

						uint materialIndex = uTexelFetch1D( materialIndexAttribute, surfaceHit.faceIndices.x ).r;
						Material material = readMaterialInfo( materials, materialIndex );

						#if FEATURE_FOG

						if ( hitType == FOG_HIT ) {

							material = state.fogMaterial;
							state.accumulatedRoughness += 0.2;

						} else if ( material.fogVolume ) {

							state.fogMaterial = material;
							state.fogMaterial.fogVolume = surfaceHit.side == 1.0;

							ray.origin = stepRayOrigin( ray.origin, ray.direction, - surfaceHit.faceNormal, surfaceHit.dist );

							i -= sign( state.transmissiveTraversals );
							state.transmissiveTraversals -= sign( state.transmissiveTraversals );
							continue;

						}

						#endif

						// early out if this is a matte material
						if ( material.matte && state.firstRay ) {

							gl_FragColor = vec4( 0.0 );
							break;

						}

						// if we've determined that this is a shadow ray and we've hit an item with no shadow casting
						// then skip it
						if ( ! material.castShadow && state.isShadowRay ) {

							ray.origin = stepRayOrigin( ray.origin, ray.direction, - surfaceHit.faceNormal, surfaceHit.dist );
							continue;

						}

						SurfaceRecord surf;
						if (
							getSurfaceRecord(
								material, surfaceHit, attributesArray, state.accumulatedRoughness,
								surf
							) == SKIP_SURFACE
						) {

							// only allow a limited number of transparency discards otherwise we could
							// crash the context with too long a loop.
							i -= sign( state.transmissiveTraversals );
							state.transmissiveTraversals -= sign( state.transmissiveTraversals );

							ray.origin = stepRayOrigin( ray.origin, ray.direction, - surfaceHit.faceNormal, surfaceHit.dist );
							continue;

						}

						scatterRec = bsdfSample( - ray.direction, surf );
						state.isShadowRay = scatterRec.specularPdf < rand( 4 );

						bool isBelowSurface = ! surf.volumeParticle && dot( scatterRec.direction, surf.faceNormal ) < 0.0;
						vec3 hitPoint = stepRayOrigin( ray.origin, ray.direction, isBelowSurface ? - surf.faceNormal : surf.faceNormal, surfaceHit.dist );

						// next event estimation
						#if FEATURE_MIS

						gl_FragColor.rgb += directLightContribution( - ray.direction, surf, state, hitPoint );

						#endif

						// accumulate a roughness value to offset diffuse, specular, diffuse rays that have high contribution
						// to a single pixel resulting in fireflies
						// TODO: handle transmissive surfaces
						if ( ! surf.volumeParticle && ! isBelowSurface ) {

							// determine if this is a rough normal or not by checking how far off straight up it is
							vec3 halfVector = normalize( - ray.direction + scatterRec.direction );
							state.accumulatedRoughness += max(
								sin( acosApprox( dot( halfVector, surf.normal ) ) ),
								sin( acosApprox( dot( halfVector, surf.clearcoatNormal ) ) )
							);

							state.transmissiveRay = false;

						}

						// accumulate emissive color
						gl_FragColor.rgb += ( surf.emission * state.throughputColor );

						// skip the sample if our PDF or ray is impossible
						if ( scatterRec.pdf <= 0.0 || ! isDirectionValid( scatterRec.direction, surf.normal, surf.faceNormal ) ) {

							break;

						}

						// if we're bouncing around the inside a transmissive material then decrement
						// perform this separate from a bounce
						bool isTransmissiveRay = ! surf.volumeParticle && dot( scatterRec.direction, surf.faceNormal * surfaceHit.side ) < 0.0;
						if ( ( isTransmissiveRay || isBelowSurface ) && state.transmissiveTraversals > 0 ) {

							state.transmissiveTraversals --;
							i --;

						}

						//

						// handle throughput color transformation
						// attenuate the throughput color by the medium color
						if ( ! surf.frontFace ) {

							state.throughputColor *= transmissionAttenuation( surfaceHit.dist, surf.attenuationColor, surf.attenuationDistance );

						}

						#if FEATURE_RUSSIAN_ROULETTE

						// russian roulette path termination
						// https://www.arnoldrenderer.com/research/physically_based_shader_design_in_arnold.pdf
						uint minBounces = 3u;
						float depthProb = float( state.depth < minBounces );

						float rrProb = luminance( state.throughputColor * scatterRec.color / scatterRec.pdf );
						rrProb /= luminance( state.throughputColor );
						rrProb = sqrt( rrProb );
						rrProb = max( rrProb, depthProb );
						rrProb = min( rrProb, 1.0 );
						if ( rand( 8 ) > rrProb ) {

							break;

						}

						// perform sample clamping here to avoid bright pixels
						state.throughputColor *= min( 1.0 / rrProb, 20.0 );

						#endif

						// adjust the throughput and discard and exit if we find discard the sample if there are any NaNs
						state.throughputColor *= scatterRec.color / scatterRec.pdf;
						if ( any( isnan( state.throughputColor ) ) || any( isinf( state.throughputColor ) ) ) {

							break;

						}

						//

						// prepare for next ray
						ray.direction = scatterRec.direction;
						ray.origin = hitPoint;

					}

					gl_FragColor.a *= opacity;

					#if DEBUG_MODE == 1

					// output the number of rays checked in the path and number of
					// transmissive rays encountered.
					gl_FragColor.rgb = vec3(
						float( state.depth ),
						transmissiveBounces - state.transmissiveTraversals,
						0.0
					);
					gl_FragColor.a = 1.0;

					#endif

				}

			`}),this.setValues(e)}}});function*Pf(){let{_renderer:n,_fsQuad:e,_blendQuad:t,_primaryTarget:i,_blendTargets:o,_sobolTarget:s,_subframe:r,alpha:l,material:c}=this,f=new Ye,h=new Ye,u=t.material,[a,d]=o;for(;;){l?(u.opacity=this._opacityFactor/(this.samples+1),c.blending=ce,c.opacity=1):(c.opacity=this._opacityFactor/(this.samples+1),c.blending=Si);let[g,y,m,b]=r,p=i.width,v=i.height;c.resolution.set(p*m,v*b),c.sobolTexture=s.texture,c.stratifiedTexture.init(20,c.bounces+c.transmissiveBounces+5),c.stratifiedTexture.next(),c.seed++;let x=this.tiles.x||1,T=this.tiles.y||1,R=x*T,P=Math.ceil(p*m),_=Math.ceil(v*b),M=Math.floor(g*p),S=Math.floor(y*v),I=Math.ceil(P/x),w=Math.ceil(_/T);for(let E=0;E<T;E++)for(let C=0;C<x;C++){let F=n.getRenderTarget(),B=n.autoClear,ee=n.getScissorTest();n.getScissor(f),n.getViewport(h);let le=C,V=E;if(!this.stableTiles){let O=this._currentTile%(x*T);le=O%x,V=~~(O/x),this._currentTile=O+1}let Z=T-V-1;i.scissor.set(M+le*I,S+Z*w,Math.min(I,P-le*I),Math.min(w,_-Z*w)),i.viewport.set(M,S,P,_),n.setRenderTarget(i),n.setScissorTest(!0),n.autoClear=!1,e.render(n),n.setViewport(h),n.setScissor(f),n.setScissorTest(ee),n.setRenderTarget(F),n.autoClear=B,l&&(u.target1=a.texture,u.target2=i.texture,n.setRenderTarget(d),t.render(n),n.setRenderTarget(F)),this.samples+=1/R,C===x-1&&E===T-1&&(this.samples=Math.round(this.samples)),yield}[a,d]=[d,a]}}var Qc,yi,_s=A(()=>{N();De();dl();vl();ws();Qc=new de,yi=class{get material(){return this._fsQuad.material}set material(e){this._fsQuad.material.removeEventListener("recompilation",this._compileFunction),e.addEventListener("recompilation",this._compileFunction),this._fsQuad.material=e}get target(){return this._alpha?this._blendTargets[1]:this._primaryTarget}set alpha(e){this._alpha!==e&&(e||(this._blendTargets[0].dispose(),this._blendTargets[1].dispose()),this._alpha=e,this.reset())}get alpha(){return this._alpha}get isCompiling(){return!!this._compilePromise}constructor(e){this.camera=null,this.tiles=new L(3,3),this.stableNoise=!1,this.stableTiles=!0,this.samples=0,this._subframe=new Ye(0,0,1,1),this._opacityFactor=1,this._renderer=e,this._alpha=!1,this._fsQuad=new ne(new Jr),this._blendQuad=new ne(new Dr),this._task=null,this._currentTile=0,this._compilePromise=null,this._sobolTarget=new Or().generate(e),this._primaryTarget=new pe(1,1,{format:W,type:X,magFilter:H,minFilter:H}),this._blendTargets=[new pe(1,1,{format:W,type:X,magFilter:H,minFilter:H}),new pe(1,1,{format:W,type:X,magFilter:H,minFilter:H})],this._compileFunction=()=>{let t=this.compileMaterial(this._fsQuad._mesh);t.then(()=>{this._compilePromise===t&&(this._compilePromise=null)}),this._compilePromise=t},this.material.addEventListener("recompilation",this._compileFunction)}compileMaterial(){return this._renderer.compileAsync(this._fsQuad._mesh)}setCamera(e){let{material:t}=this;t.cameraWorldMatrix.copy(e.matrixWorld),t.invProjectionMatrix.copy(e.projectionMatrixInverse),t.physicalCamera.updateFrom(e);let i=0;e.projectionMatrix.elements[15]>0&&(i=1),e.isEquirectCamera&&(i=2),t.setDefine("CAMERA_TYPE",i),this.camera=e}setSize(e,t){e=Math.ceil(e),t=Math.ceil(t),!(this._primaryTarget.width===e&&this._primaryTarget.height===t)&&(this._primaryTarget.setSize(e,t),this._blendTargets[0].setSize(e,t),this._blendTargets[1].setSize(e,t),this.reset())}getSize(e){e.x=this._primaryTarget.width,e.y=this._primaryTarget.height}dispose(){this._primaryTarget.dispose(),this._blendTargets[0].dispose(),this._blendTargets[1].dispose(),this._sobolTarget.dispose(),this._fsQuad.dispose(),this._blendQuad.dispose(),this._task=null}reset(){let{_renderer:e,_primaryTarget:t,_blendTargets:i}=this,o=e.getRenderTarget(),s=e.getClearAlpha();e.getClearColor(Qc),e.setRenderTarget(t),e.setClearColor(0,0),e.clearColor(),e.setRenderTarget(i[0]),e.setClearColor(0,0),e.clearColor(),e.setRenderTarget(i[1]),e.setClearColor(0,0),e.clearColor(),e.setClearColor(Qc,s),e.setRenderTarget(o),this.samples=0,this._task=null,this.material.stratifiedTexture.stableNoise=this.stableNoise,this.stableNoise&&(this.material.seed=0,this.material.stratifiedTexture.reset())}update(){this.material.onBeforeRender(),!this.isCompiling&&(this._task||(this._task=Pf.call(this)),this._task.next())}}});var yt,Zc,eo,to,io,Ss=A(()=>{N();yt=new L,Zc=new L,eo=new fn,to=new de,io=class extends te{constructor(e=512,t=512){super(new Uint16Array(e*t*4),e,t,W,Q,Ai,he,Pe,me,me),this.generationCallback=null}update(){this.dispose(),this.needsUpdate=!0;let{data:e,width:t,height:i}=this.image;for(let o=0;o<t;o++)for(let s=0;s<i;s++){Zc.set(t,i),yt.set(o/t,s/i),yt.x-=.5,yt.y=1-yt.y,eo.theta=yt.x*2*Math.PI,eo.phi=yt.y*Math.PI,eo.radius=1,this.generationCallback(eo,yt,Zc,to);let l=4*(s*t+o);e[l+0]=re.toHalfFloat(to.r),e[l+1]=re.toHalfFloat(to.g),e[l+2]=re.toHalfFloat(to.b),e[l+3]=re.toHalfFloat(1)}}copy(e){return super.copy(e),this.generationCallback=e.generationCallback,this}}});var Kc,ro,Ms=A(()=>{N();Ss();Kc=new D,ro=class extends io{constructor(e=512){super(e,e),this.topColor=new de().set(16777215),this.bottomColor=new de().set(0),this.exponent=2,this.generationCallback=(t,i,o,s)=>{Kc.setFromSpherical(t);let r=Kc.y*.5+.5;s.lerpColors(this.bottomColor,this.topColor,r**this.exponent)}}copy(e){return super.copy(e),this.topColor.copy(e.topColor),this.bottomColor.copy(e.bottomColor),this}}});var oo,Jc=A(()=>{N();oo=class extends oe{get map(){return this.uniforms.map.value}set map(e){this.uniforms.map.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}constructor(e){super({uniforms:{map:{value:null},opacity:{value:1}},vertexShader:`
				varying vec2 vUv;
				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}
			`,fragmentShader:`
				uniform sampler2D map;
				uniform float opacity;
				varying vec2 vUv;

				vec4 clampedTexelFatch( sampler2D map, ivec2 px, int lod ) {

					vec4 res = texelFetch( map, ivec2( px.x, px.y ), 0 );

					#if defined( TONE_MAPPING )

					res.xyz = toneMapping( res.xyz );

					#endif

			  		return linearToOutputTexel( res );

				}

				void main() {

					vec2 size = vec2( textureSize( map, 0 ) );
					vec2 pxUv = vUv * size;
					vec2 pxCurr = floor( pxUv );
					vec2 pxFrac = fract( pxUv ) - 0.5;
					vec2 pxOffset;
					pxOffset.x = pxFrac.x > 0.0 ? 1.0 : - 1.0;
					pxOffset.y = pxFrac.y > 0.0 ? 1.0 : - 1.0;

					vec2 pxNext = clamp( pxOffset + pxCurr, vec2( 0.0 ), size - 1.0 );
					vec2 alpha = abs( pxFrac );

					vec4 p1 = mix(
						clampedTexelFatch( map, ivec2( pxCurr.x, pxCurr.y ), 0 ),
						clampedTexelFatch( map, ivec2( pxNext.x, pxCurr.y ), 0 ),
						alpha.x
					);

					vec4 p2 = mix(
						clampedTexelFatch( map, ivec2( pxCurr.x, pxNext.y ), 0 ),
						clampedTexelFatch( map, ivec2( pxNext.x, pxNext.y ), 0 ),
						alpha.x
					);

					gl_FragColor = mix( p1, p2, alpha.y );
					gl_FragColor.a *= opacity;
					#include <premultiplied_alpha_fragment>

				}
			`}),this.setValues(e)}}});var As,bi,eu=A(()=>{N();De();bs();As=class extends oe{constructor(){super({uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:`
				varying vec2 vUv;
				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`
				#define ENVMAP_TYPE_CUBE_UV

				uniform samplerCube envMap;
				uniform float flipEnvMap;
				varying vec2 vUv;

				#include <common>
				#include <cube_uv_reflection_fragment>

				${Kr}

				void main() {

					vec3 rayDirection = equirectUvToDirection( vUv );
					rayDirection.x *= flipEnvMap;
					gl_FragColor = textureCube( envMap, rayDirection );

				}`}),this.depthWrite=!1,this.depthTest=!1}},bi=class{constructor(e){this._renderer=e,this._quad=new ne(new As)}generate(e,t=null,i=null){if(!e.isCubeTexture)throw new Error("CubeToEquirectMaterial: Source can only be cube textures.");let o=e.images[0],s=this._renderer,r=this._quad;t===null&&(t=4*o.height),i===null&&(i=2*o.height);let l=new pe(t,i,{type:X,colorSpace:o.colorSpace}),c=o.height,f=Math.log2(c)-2,h=1/c,u=1/(3*Math.max(Math.pow(2,f),112));r.material.defines.CUBEUV_MAX_MIP=`${f}.0`,r.material.defines.CUBEUV_TEXEL_WIDTH=u,r.material.defines.CUBEUV_TEXEL_HEIGHT=h,r.material.uniforms.envMap.value=e,r.material.uniforms.flipEnvMap.value=e.isRenderTargetTexture?1:-1,r.material.needsUpdate=!0;let a=s.getRenderTarget(),d=s.autoClear;s.autoClear=!0,s.setRenderTarget(l),r.render(s),s.setRenderTarget(a),s.autoClear=d;let g=new Uint16Array(t*i*4),y=new Float32Array(t*i*4);s.readRenderTargetPixels(l,0,0,t,i,y),l.dispose();for(let b=0,p=y.length;b<p;b++)g[b]=re.toHalfFloat(y[b]);let m=new te(g,t,i,W,Q);return m.minFilter=Os,m.magFilter=me,m.wrapS=he,m.wrapT=he,m.mapping=Ai,m.needsUpdate=!0,m}dispose(){this._quad.dispose()}}});function If(n){return n.extensions.get("EXT_float_blend")}var Vt,so,tu=A(()=>{N();us();_s();De();Ms();gs();Jc();eu();Vt=new L,so=class{get multipleImportanceSampling(){return!!this._pathTracer.material.defines.FEATURE_MIS}set multipleImportanceSampling(e){this._pathTracer.material.setDefine("FEATURE_MIS",e?1:0)}get transmissiveBounces(){return this._pathTracer.material.transmissiveBounces}set transmissiveBounces(e){this._pathTracer.material.transmissiveBounces=e}get bounces(){return this._pathTracer.material.bounces}set bounces(e){this._pathTracer.material.bounces=e}get filterGlossyFactor(){return this._pathTracer.material.filterGlossyFactor}set filterGlossyFactor(e){this._pathTracer.material.filterGlossyFactor=e}get samples(){return this._pathTracer.samples}get target(){return this._pathTracer.target}get tiles(){return this._pathTracer.tiles}get stableNoise(){return this._pathTracer.stableNoise}set stableNoise(e){this._pathTracer.stableNoise=e}get isCompiling(){return!!this._pathTracer.isCompiling}constructor(e){console.warn('WebGLPathTracer: This class has been deprecated and will be removed in a future release. Use "WebGPUPathTracer" instead.'),this._renderer=e,this._generator=new Er,this._pathTracer=new yi(e),this._queueReset=!1,this._clock=new un,this._compilePromise=null,this._lowResPathTracer=new yi(e),this._lowResPathTracer.tiles.set(1,1),this._quad=new ne(new oo({map:null,transparent:!0,blending:ce,premultipliedAlpha:e.getContextAttributes().premultipliedAlpha})),this._materials=null,this._previousEnvironment=null,this._previousBackground=null,this._internalBackground=null,this.renderDelay=100,this.minSamples=5,this.fadeDuration=500,this.enablePathTracing=!0,this.pausePathTracing=!1,this.dynamicLowRes=!1,this.lowResScale=.25,this.renderScale=1,this.synchronizeRenderSize=!0,this.rasterizeScene=!0,this.renderToCanvas=!0,this.textureSize=new L(1024,1024),this.rasterizeSceneCallback=(t,i)=>{this._renderer.render(t,i)},this.renderToCanvasCallback=(t,i,o)=>{let s=i.autoClear;i.autoClear=!1,o.render(i),i.autoClear=s},this.setScene(new Qs,new Fi)}setBVHWorker(e){this._generator.setBVHWorker(e)}setScene(e,t,i={}){e.updateMatrixWorld(!0),t.updateMatrixWorld();let o=this._generator;if(o.setObjects(e),this._buildAsync)return o.generateAsync(i.onProgress).then(s=>this._updateFromResults(e,t,s));{let s=o.generate();return this._updateFromResults(e,t,s)}}setSceneAsync(...e){this._buildAsync=!0;let t=this.setScene(...e);return this._buildAsync=!1,t}setCamera(e){this.camera=e,this.updateCamera()}updateCamera(){let e=this.camera;e.updateMatrixWorld(),this._pathTracer.setCamera(e),this._lowResPathTracer.setCamera(e),this.reset()}updateMaterials(){let e=this._pathTracer.material,t=this._renderer,i=this._materials,o=this.textureSize,s=Rl(i);e.textures.setTextures(t,s,o.x,o.y),e.materials.updateFrom(i,s),this.reset()}updateLights(){let e=this.scene,t=this._renderer,i=this._pathTracer.material,o=El(e),s=Il(o);i.lights.updateFrom(o,s),i.iesProfiles.setTextures(t,s),this.reset()}updateEnvironment(){let e=this.scene,t=this._pathTracer.material;if(this._internalBackground&&(this._internalBackground.dispose(),this._internalBackground=null),t.backgroundBlur=e.backgroundBlurriness,t.backgroundIntensity=e.backgroundIntensity??1,t.backgroundRotation.makeRotationFromEuler(e.backgroundRotation).invert(),e.background===null)t.backgroundMap=null,t.backgroundAlpha=0;else if(e.background.isColor){this._colorBackground=this._colorBackground||new ro(16);let i=this._colorBackground;i.topColor.equals(e.background)||(i.topColor.set(e.background),i.bottomColor.set(e.background),i.update()),t.backgroundMap=i,t.backgroundAlpha=1}else if(e.background.isCubeTexture){if(e.background!==this._previousBackground){let i=new bi(this._renderer).generate(e.background);this._internalBackground=i,t.backgroundMap=i,t.backgroundAlpha=1}}else t.backgroundMap=e.background,t.backgroundAlpha=1;if(t.environmentIntensity=e.environment!==null?e.environmentIntensity??1:0,t.environmentRotation.makeRotationFromEuler(e.environmentRotation).invert(),this._previousEnvironment!==e.environment&&e.environment!==null)if(e.environment.isCubeTexture){let i=new bi(this._renderer).generate(e.environment);t.envMapInfo.updateFrom(i)}else t.envMapInfo.updateFrom(e.environment);this._previousEnvironment=e.environment,this._previousBackground=e.background,this.reset()}_updateFromResults(e,t,i){let{materials:o,geometry:s,bvh:r,bvhChanged:l,needsMaterialIndexUpdate:c}=i;this._materials=o;let h=this._pathTracer.material;return l&&(h.bvh.updateFrom(r),h.attributesArray.updateFrom(s.attributes.normal,s.attributes.tangent,s.attributes.uv,s.attributes.color)),c&&h.materialIndexAttribute.updateFrom(s.attributes.materialIndex),this._previousScene=e,this.scene=e,this.camera=t,this.updateCamera(),this.updateMaterials(),this.updateEnvironment(),this.updateLights(),i}renderSample(){let e=this._lowResPathTracer,t=this._pathTracer,i=this._renderer,o=this._clock,s=this._quad;this._updateScale(),this._queueReset&&(t.reset(),e.reset(),this._queueReset=!1,s.material.opacity=0,o.start());let r=o.getDelta()*1e3,l=o.getElapsedTime()*1e3;if(!this.pausePathTracing&&this.enablePathTracing&&this.renderDelay<=l&&!this.isCompiling&&t.update(),t.alpha=t.material.backgroundAlpha!==1||!If(i),e.alpha=t.alpha,this.renderToCanvas){let c=this._renderer,f=this.minSamples;if(l>=this.renderDelay&&this.samples>=this.minSamples&&(this.fadeDuration!==0?s.material.opacity=Math.min(s.material.opacity+r/this.fadeDuration,1):s.material.opacity=1),!this.enablePathTracing||this.samples<f||s.material.opacity<1){if(this.dynamicLowRes&&!this.isCompiling){e.samples<1&&(e.material=t.material,e.update());let h=s.material.opacity;s.material.opacity=1-s.material.opacity,s.material.map=e.target.texture,s.render(c),s.material.opacity=h}(!this.dynamicLowRes&&this.rasterizeScene||this.dynamicLowRes&&this.isCompiling)&&this.rasterizeSceneCallback(this.scene,this.camera)}this.enablePathTracing&&s.material.opacity>0&&(s.material.opacity<1&&(s.material.blending=this.dynamicLowRes?Mi:Si),s.material.map=t.target.texture,this.renderToCanvasCallback(t.target,c,s),s.material.blending=ce)}}reset(){this._queueReset=!0,this._pathTracer.samples=0}dispose(){this._quad.dispose(),this._quad.material.dispose(),this._pathTracer.dispose()}_updateScale(){if(this.synchronizeRenderSize){this._renderer.getDrawingBufferSize(Vt);let e=Math.floor(this.renderScale*Vt.x),t=Math.floor(this.renderScale*Vt.y);if(this._pathTracer.getSize(Vt),Vt.x!==e||Vt.y!==t){let i=this.lowResScale;this._pathTracer.setSize(e,t),this._lowResPathTracer.setSize(Math.floor(e*i),Math.floor(t*i))}}}getRenderTime(){return this._clock.getElapsedTime()*1e3}}});var iu=A(()=>{});var ru=A(()=>{});var ou=A(()=>{});var su=A(()=>{});var nu=A(()=>{});var au=A(()=>{});var lu=A(()=>{});var cu=A(()=>{us();tu();ms();iu();ru();ou();Ss();Ms();su();nu();au();lu();ws();_s()});async function qx({THREE:n,renderer:e,scene:t,camera:i,sun:o,sunDir:s,reflector:r,water:l,pointLights:c,M:f,Q:h,SHOT:u,hudS:a}){let d=await new Bi().setDataType(n.FloatType).loadAsync("hdri/kloppenheim_06_puresky-2k.hdr"),{width:g,height:y,data:m}=d.image,b=0,p=0;for(let O=0;O<g*y;O++){let k=m[O*4]*.2126+m[O*4+1]*.7152+m[O*4+2]*.0722;k>b&&(b=k,p=O)}let v=p%g,x=Math.round((Math.atan2(s.z,s.x)/(2*Math.PI)+.5)*g),T=((x-v)%g+g)%g;if(T){let O=m.slice();for(let k=0;k<y;k++)for(let J=0;J<g;J++){let ye=(k*g+J)*4,fe=(k*g+(J+T)%g)*4;m[fe]=O[ye],m[fe+1]=O[ye+1],m[fe+2]=O[ye+2],m[fe+3]=O[ye+3]}}let R=+(h.get("hk")||.4),P=+(h.get("warm")||1);for(let O=0;O<y;O++){let k=Math.abs((O+.5)/y-.5)*180,J=Math.max(0,1-k/25)*P,ye=R*(1+.25*J),fe=R*(1-.12*J),je=R*(1-.35*J);for(let Se=0;Se<g;Se++){let Me=(O*g+Se)*4;m[Me]*=ye,m[Me+1]*=fe,m[Me+2]*=je}}d.mapping=n.EquirectangularReflectionMapping,d.needsUpdate=!0,t.background=d,t.environment=d,t.environmentIntensity=+(h.get("env")||1),t.backgroundIntensity=1,window.__hdriSun={sx:v,want:x,shift:T,best:b};let _=new zi(e,new n.WebGLRenderTarget(1,1,{type:n.HalfFloatType,samples:4}));_.addPass(new Ui(t,i));let M=new Tt(t,i,innerWidth,innerHeight);M.output=Tt.OUTPUT.Default,M.blendIntensity=.8,_.addPass(M);let S=new wt(new n.Vector2(innerWidth,innerHeight),.35,.6,.92);_.addPass(S),_.addPass(new Hi);let I=()=>{_.setSize(innerWidth,innerHeight),_.setPixelRatio(e.getPixelRatio())};I();let w=new so(e);w.bounces=+(h.get("bounces")||6),w.transmissiveBounces=10,w.filterGlossyFactor=.4,w.multipleImportanceSampling=!0,w.renderDelay=u?0:250,w.minSamples=u?1:3,w.fadeDuration=u?0:400,w.tiles.set(+(h.get("tiles")||1),+(h.get("tiles")||1)),w.renderScale=+(h.get("ptscale")||1),w.textureSize.set(2048,2048),w.rasterizeSceneCallback=()=>_.render(),r.visible=!1,l.visible=!0;let E=o.intensity;o.intensity=+(h.get("ptsun")||0);let C=+(h.get("em")||1),F=[f.lamp,f.strip,f.shade,f.facet].map(O=>O.emissiveIntensity);f.lamp.emissiveIntensity*=C,f.strip.emissiveIntensity*=C,f.shade.emissiveIntensity*=C,f.facet.emissiveIntensity=0;let B=c.map(O=>O.intensity),ee=+(h.get("pl")||1.5);c.forEach(O=>{O.intensity*=ee,O.decay=2,O.distance=0});let le=performance.now();w.setScene(t,i),window.__ptBuildMs=performance.now()-le,[f.lamp,f.strip,f.shade,f.facet].forEach((O,k)=>O.emissiveIntensity=F[k]),r.visible=!0,l.visible=!1,o.intensity=E,c.forEach((O,k)=>{O.intensity=B[k],O.decay=1.3,O.distance=15});let V=performance.now(),Z=+(h.get("spp")||0);return{resize:I,get samples(){return w.samples},render(O){O&&(w.updateCamera(),V=performance.now()),w.renderSample(),window.__samples=w.samples,a&&(a.textContent=w.samples>=1?`PT ${Math.floor(w.samples)} spp`:"raster"),u&&Z&&w.samples>=Z&&(window.__done=!0)}}}var Rf=A(()=>{hn();pn();gn();Tn();Sn();An();cu()});Rf();export{qx as setupUltra};
