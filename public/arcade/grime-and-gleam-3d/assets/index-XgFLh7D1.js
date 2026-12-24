var $t=Object.defineProperty;var qt=(p,e,s)=>e in p?$t(p,e,{enumerable:!0,configurable:!0,writable:!0,value:s}):p[e]=s;var l=(p,e,s)=>qt(p,typeof e!="symbol"?e+"":e,s);import{M,O as Xt,B as Ee,F as ft,S as le,U as $e,V as ee,W as Pe,H as Ge,N as Yt,C as zt,R as jt,a as Qt,b as Kt,L as Zt,c as Jt,d as es,A as Ft,e as ts,f as ss,g as is,h as Q,i as S,j as je,k as Me,l as de,D as as,P as lt,m as pe,n as ct,o as os,p as ns,q as Gt,r as rs,s as qe,t as ze,u as ls,v as gt,w as cs,x as vt,y as wt,z as hs,E as _t,G as ae,I as us,J as z,K as ht,Q as Ut,T as Xe,X as _e,Y as Ue,Z as g,_ as f,$ as P,a0 as X,a1 as we,a2 as xe,a3 as ye,a4 as Ve,a5 as Re,a6 as We,a7 as Ye,a8 as it,a9 as ds,aa as ms,ab as ut,ac as yt,ad as ps,ae as fs,af as bt,ag as gs,ah as vs,ai as ws,aj as ys}from"./three-CO8ikktx.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))t(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&t(o)}).observe(document,{childList:!0,subtree:!0});function s(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function t(i){if(i.ep)return;i.ep=!0;const a=s(i);fetch(i.href,a)}})();const Wt={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ie{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const bs=new Xt(-1,1,1,-1,0,1);class Ms extends Ee{constructor(){super(),this.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ft([0,2,0,0,2,0],2))}}const xs=new Ms;class dt{constructor(e){this._mesh=new M(xs,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,bs)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class at extends Ie{constructor(e,s){super(),this.textureID=s!==void 0?s:"tDiffuse",e instanceof le?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=$e.clone(e.uniforms),this.material=new le({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new dt(this.material)}render(e,s,t){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=t.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(s),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Mt extends Ie{constructor(e,s){super(),this.scene=e,this.camera=s,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,s,t){const i=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let o,n;this.inverse?(o=0,n=1):(o=1,n=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),a.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),a.buffers.stencil.setClear(n),a.buffers.stencil.setLocked(!0),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(s),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(i.EQUAL,1,4294967295),a.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),a.buffers.stencil.setLocked(!0)}}class Ts extends Ie{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Ss{constructor(e,s){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),s===void 0){const t=e.getSize(new ee);this._width=t.width,this._height=t.height,s=new Pe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ge}),s.texture.name="EffectComposer.rt1"}else this._width=s.width,this._height=s.height;this.renderTarget1=s,this.renderTarget2=s.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new at(Wt),this.copyPass.material.blending=Yt,this.clock=new zt}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,s){this.passes.splice(s,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const s=this.passes.indexOf(e);s!==-1&&this.passes.splice(s,1)}isLastEnabledPass(e){for(let s=e+1;s<this.passes.length;s++)if(this.passes[s].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const s=this.renderer.getRenderTarget();let t=!1;for(let i=0,a=this.passes.length;i<a;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,t),o.needsSwap){if(t){const n=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(n.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(n.EQUAL,1,4294967295)}this.swapBuffers()}Mt!==void 0&&(o instanceof Mt?t=!0:o instanceof Ts&&(t=!1))}}this.renderer.setRenderTarget(s)}reset(e){if(e===void 0){const s=this.renderer.getSize(new ee);this._pixelRatio=this.renderer.getPixelRatio(),this._width=s.width,this._height=s.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,s){this._width=e,this._height=s;const t=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(t,i),this.renderTarget2.setSize(t,i);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(t,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Cs={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class ks extends Ie{constructor(){super();const e=Cs;this.uniforms=$e.clone(e.uniforms),this.material=new jt({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new dt(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,s,t){this.uniforms.tDiffuse.value=t.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Qt.getTransfer(this._outputColorSpace)===Kt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Zt?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Jt?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===es?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ft?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ts?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ss?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===is&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(s),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Ps extends Ie{constructor(e,s,t=null,i=null,a=null){super(),this.scene=e,this.camera=s,this.overrideMaterial=t,this.clearColor=i,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Q}render(e,s,t){const i=e.autoClear;e.autoClear=!1;let a,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:t),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=i}}const Rs={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Q(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ae extends Ie{constructor(e,s,t,i){super(),this.strength=s!==void 0?s:1,this.radius=t,this.threshold=i,this.resolution=e!==void 0?new ee(e.x,e.y):new ee(256,256),this.clearColor=new Q(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Pe(a,o,{type:Ge}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const v=new Pe(a,o,{type:Ge});v.texture.name="UnrealBloomPass.h"+d,v.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(v);const m=new Pe(a,o,{type:Ge});m.texture.name="UnrealBloomPass.v"+d,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),a=Math.round(a/2),o=Math.round(o/2)}const n=Rs;this.highPassUniforms=$e.clone(n.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new le({uniforms:this.highPassUniforms,vertexShader:n.vertexShader,fragmentShader:n.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];a=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(c[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new ee(1/a,1/o),a=Math.round(a/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=s,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new S(1,1,1),new S(1,1,1),new S(1,1,1),new S(1,1,1),new S(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Wt;this.copyUniforms=$e.clone(h.uniforms),this.blendMaterial=new le({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:je,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Q,this.oldClearAlpha=1,this.basic=new Me,this.fsQuad=new dt(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,s){let t=Math.round(e/2),i=Math.round(s/2);this.renderTargetBright.setSize(t,i);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(t,i),this.renderTargetsVertical[a].setSize(t,i),this.separableBlurMaterials[a].uniforms.invSize.value=new ee(1/t,1/i),t=Math.round(t/2),i=Math.round(i/2)}render(e,s,t,i,a){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),a&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=t.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=t.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let n=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=n.texture,this.separableBlurMaterials[c].uniforms.direction.value=Ae.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=Ae.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),n=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeparableBlurMaterial(e){const s=[];for(let t=0;t<e;t++)s.push(.39894*Math.exp(-.5*t*t/(e*e))/e);return new le({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ee(.5,.5)},direction:{value:new ee(.5,.5)},gaussianCoefficients:{value:s}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new le({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Ae.BlurDirectionX=new ee(1,0);Ae.BlurDirectionY=new ee(0,1);const As={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new ee(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		// FXAA algorithm from NVIDIA, C# implementation by Jasper Flick, GLSL port by Dave Hoskins
		// http://developer.download.nvidia.com/assets/gamedev/files/sdk/11/FXAA_WhitePaper.pdf
		// https://catlikecoding.com/unity/tutorials/advanced-rendering/fxaa/

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[EDGE_STEP_COUNT] = float[EDGE_STEP_COUNT]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D  tex2D, vec2 uv ) {

			return texture( tex2D, uv );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2(uOffset, vOffset);
			return SampleLuminance(tex2D, uv);

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv,  0.0,  1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv,  1.0,  0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv,  0.0, -1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, -1.0,  0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv,  1.0,  1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, -1.0,  1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv,  1.0, -1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, -1.0, -1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;
			
			if (pGradient < nGradient) {

				e.pixelStep = -e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D  tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if (e.isHorizontal) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[0];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[i];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( !pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[0];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[i];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( !nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {
				
				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D  tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );
			if ( ShouldSkipPixel( luminance ) ) {

				return Sample( tex2D, uv );

			}

			float pixelBlend = DeterminePixelBlendFactor( luminance );
			EdgeData edge = DetermineEdge( texSize, luminance );
			float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
			float finalBlend = max( pixelBlend, edgeBlend );

			if (edge.isHorizontal) {

				uv.y += edge.pixelStep * finalBlend;

			} else {

				uv.x += edge.pixelStep * finalBlend;

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );
			
		}`};class Bs{constructor(){l(this,"ctx",null);l(this,"masterGain",null);l(this,"sprayGain",null);l(this,"sprayFilterLow",null);l(this,"sprayFilterHigh",null);l(this,"turboLfoGain",null);l(this,"breezeGain",null);l(this,"noiseBuffer",null);l(this,"volume",.8);l(this,"userMuted",!1);l(this,"adMuted",!1);l(this,"portalMuted",!1);l(this,"hiddenMuted",!1);l(this,"initialized",!1)}unlock(){if(this.initialized){this.ctx?.state==="suspended"&&this.ctx.resume();return}const e=window.AudioContext||window.webkitAudioContext;if(e)try{const s=new e;this.ctx=s;const t=s.createGain();t.gain.value=this.effectiveVolume(),t.connect(s.destination),this.masterGain=t;const i=Math.floor(s.sampleRate*2.5),a=s.createBuffer(1,i,s.sampleRate),o=a.getChannelData(0);let n=0,c=0,u=0,h=0,d=0,v=0,m=0;for(let F=0;F<i;F++){const E=Math.random()*2-1;n=.99886*n+E*.0555179,c=.99332*c+E*.0750759,u=.969*u+E*.153852,h=.8665*h+E*.3104856,d=.55*d+E*.5329522,v=-.7616*v-E*.016898,o[F]=(n+c+u+h+d+v+m+E*.5362)*.09,m=E*.115926}this.noiseBuffer=a;const w=s.createBufferSource();w.buffer=a,w.loop=!0;const y=s.createBiquadFilter();y.type="bandpass",y.frequency.value=1100,y.Q.value=.7;const C=s.createBiquadFilter();C.type="highpass",C.frequency.value=1800;const T=s.createGain();T.gain.value=1e-4;const b=s.createOscillator();b.type="sine",b.frequency.value=24;const k=s.createGain();k.gain.value=0,b.connect(k),k.connect(T.gain),b.start(),w.connect(y),y.connect(C),C.connect(T),T.connect(t),w.start(),this.sprayGain=T,this.sprayFilterLow=y,this.sprayFilterHigh=C,this.turboLfoGain=k;const D=s.createBufferSource();D.buffer=a,D.loop=!0;const B=s.createBiquadFilter();B.type="lowpass",B.frequency.value=280;const G=s.createGain();G.gain.value=.08,D.connect(B),B.connect(G),G.connect(t),D.start(),this.breezeGain=G,this.initialized=!0}catch{}}effectiveVolume(){return this.userMuted||this.adMuted||this.portalMuted||this.hiddenMuted?0:this.volume}setVolume(e){this.volume=Math.max(0,Math.min(1,e)),this.applyGain()}setUserMuted(e){this.userMuted=e,this.applyGain()}setAdMuted(e){this.adMuted=e,this.applyGain()}setPortalMuted(e){this.portalMuted=e,this.applyGain()}setHiddenMuted(e){this.hiddenMuted=e,this.applyGain()}applyGain(){!this.masterGain||!this.ctx||this.masterGain.gain.setTargetAtTime(this.effectiveVolume(),this.ctx.currentTime,.03)}updateSpray(e,s,t,i,a){if(!this.ctx||!this.sprayGain||!this.sprayFilterLow||!this.sprayFilterHigh||!this.turboLfoGain)return;const o=this.ctx.currentTime;if(!e){this.sprayGain.gain.setTargetAtTime(1e-4,o,.05),this.turboLfoGain.gain.setTargetAtTime(0,o,.04);return}let n=1600,c=1100,u=t?.34:.16,h=0;s==="foam"||s==="stripper"?(n=s==="stripper"?t?1320:940:t?980:760,c=s==="stripper"?860:620,u=t?.28:.14):s==="turbo"?(n=t?2250:1750,c=1400,u=t?.42:.22,h=.09):s==="laser"?(n=t?3200:1900,c=2100,u=t?.32:.12,h=.05):s==="polish"?(n=t?640:420,c=320,u=t?.2:.05):t?i==="metal"||i==="glass"?(n=2650,c=1650):i==="ceramic"||i==="stone"?(n=1850,c=1100):(n=1150,c=720):(n=2100,c=1550),a&&(n*=1.18,u*=1.18),this.sprayFilterLow.frequency.setTargetAtTime(n,o,.04),this.sprayFilterHigh.frequency.setTargetAtTime(c,o,.04),this.sprayGain.gain.setTargetAtTime(u,o,.035),this.turboLfoGain.gain.setTargetAtTime(h,o,.04),this.breezeGain&&this.breezeGain.gain.setTargetAtTime(.05,o,.2)}playClick(){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const e=this.ctx.currentTime,s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const t=this.ctx.createBiquadFilter();t.type="bandpass",t.frequency.value=2600,t.Q.value=3.2;const i=this.ctx.createGain();i.gain.setValueAtTime(.22,e),i.gain.exponentialRampToValueAtTime(.001,e+.038),s.connect(t),t.connect(i),i.connect(this.masterGain),s.start(e),s.stop(e+.045)}playPartCleanPop(){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const e=this.ctx.currentTime,s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const t=this.ctx.createBiquadFilter();t.type="bandpass",t.frequency.setValueAtTime(900,e),t.frequency.exponentialRampToValueAtTime(3400,e+.14),t.Q.value=4.5;const i=this.ctx.createGain();i.gain.setValueAtTime(.32,e),i.gain.exponentialRampToValueAtTime(.001,e+.17),s.connect(t),t.connect(i),i.connect(this.masterGain),s.start(e),s.stop(e+.19)}playContractComplete(){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const e=this.ctx.currentTime,s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const t=this.ctx.createBiquadFilter();t.type="bandpass",t.frequency.setValueAtTime(1400,e),t.frequency.exponentialRampToValueAtTime(3800,e+.25),t.frequency.exponentialRampToValueAtTime(1100,e+.55),t.Q.value=1.8;const i=this.ctx.createGain();i.gain.setValueAtTime(.01,e),i.gain.linearRampToValueAtTime(.38,e+.08),i.gain.exponentialRampToValueAtTime(.001,e+.6),s.connect(t),t.connect(i),i.connect(this.masterGain),s.start(e),s.stop(e+.62)}playRadarPulse(){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const e=this.ctx.currentTime,s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const t=this.ctx.createBiquadFilter();t.type="bandpass",t.frequency.setValueAtTime(650,e),t.frequency.exponentialRampToValueAtTime(2200,e+.22),t.Q.value=6;const i=this.ctx.createGain();i.gain.setValueAtTime(.24,e),i.gain.exponentialRampToValueAtTime(.001,e+.26),s.connect(t),t.connect(i),i.connect(this.masterGain),s.start(e),s.stop(e+.28)}playLandingThud(){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const e=this.ctx.currentTime,s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const t=this.ctx.createBiquadFilter();t.type="lowpass",t.frequency.setValueAtTime(240,e),t.frequency.exponentialRampToValueAtTime(65,e+.16);const i=this.ctx.createGain();i.gain.setValueAtTime(.42,e),i.gain.exponentialRampToValueAtTime(.001,e+.18),s.connect(t),t.connect(i),i.connect(this.masterGain),s.start(e),s.stop(e+.2)}playWaterDrip(){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const e=this.ctx.currentTime,s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const t=this.ctx.createBiquadFilter();t.type="bandpass";const i=1100+Math.random()*500;t.frequency.setValueAtTime(i,e),t.frequency.exponentialRampToValueAtTime(i*2.1,e+.045),t.Q.value=9;const a=this.ctx.createGain();a.gain.setValueAtTime(.11,e),a.gain.exponentialRampToValueAtTime(.001,e+.055),s.connect(t),t.connect(a),a.connect(this.masterGain),s.start(e),s.stop(e+.065)}playCoinTick(){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const e=this.ctx.currentTime,s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const t=this.ctx.createBiquadFilter();t.type="bandpass",t.frequency.value=3800+Math.random()*600,t.Q.value=6.5;const i=this.ctx.createGain();i.gain.setValueAtTime(.18,e),i.gain.exponentialRampToValueAtTime(.001,e+.048),s.connect(t),t.connect(i),i.connect(this.masterGain),s.start(e),s.stop(e+.055)}playCrustShatter(){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const e=this.ctx.currentTime,s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const t=this.ctx.createBiquadFilter();t.type="bandpass",t.frequency.setValueAtTime(1650,e),t.frequency.exponentialRampToValueAtTime(420,e+.11),t.Q.value=1.6;const i=this.ctx.createGain();i.gain.setValueAtTime(.36,e),i.gain.exponentialRampToValueAtTime(.001,e+.13),s.connect(t),t.connect(i),i.connect(this.masterGain),s.start(e),s.stop(e+.14)}}const xt=0,ot=1,Ze=2,Ne=3,Es={water:{shape:xt,spread:1.9,speed:[1.9,4.1],life:[.24,.46],gravity:6.8,drag:.45,size:[.024,.044],color:[.8,.95,1],maxAlpha:.72},drip:{shape:xt,spread:.06,speed:[0,.12],life:[.45,.82],gravity:5.8,drag:.1,size:[.018,.03],color:[.82,.96,1],maxAlpha:.65},mist:{shape:Ne,spread:1.8,speed:[.45,1.2],life:[.34,.68],gravity:.4,drag:1.8,size:[.2,.38],color:[.92,.98,1],maxAlpha:.24},mud:{shape:Ze,spread:1.9,speed:[1.8,3.6],life:[.3,.54],gravity:8.2,drag:.3,size:[.028,.056],color:[.14,.085,.045],maxAlpha:.9},rust:{shape:Ze,spread:1.9,speed:[1.8,3.4],life:[.3,.52],gravity:7.8,drag:.3,size:[.026,.054],color:[.45,.14,.04],maxAlpha:.9},foam:{shape:Ne,spread:1.35,speed:[.55,1.4],life:[.44,.78],gravity:1.2,drag:1.3,size:[.11,.22],color:[.96,.99,1],maxAlpha:.82},sparkle:{shape:ot,spread:1.4,speed:[.7,1.7],life:[.55,.9],gravity:-.3,drag:1.6,size:[.18,.34],color:[1.55,1.35,.72],maxAlpha:.92},dust:{shape:Ne,spread:2.5,speed:[.45,1.3],life:[.65,1.2],gravity:-.15,drag:2.4,size:[.22,.44],color:[.55,.46,.36],maxAlpha:.26},ember:{shape:ot,spread:2.4,speed:[2.2,4.8],life:[.22,.46],gravity:4.5,drag:.7,size:[.1,.2],color:[1.8,.95,.28],maxAlpha:.95},paint:{shape:Ze,spread:2.1,speed:[1.6,3.5],life:[.32,.56],gravity:7.4,drag:.4,size:[.032,.062],color:[.28,.56,.54],maxAlpha:.92}},be=700,Is=1.55*1.55,Ls=-.02,Ds=-.18,Je=(p,e)=>p+Math.random()*(e-p);class zs{constructor(){l(this,"points");l(this,"slots",[]);l(this,"positions",new Float32Array(be*3));l(this,"velocities",new Float32Array(be*3));l(this,"colors",new Float32Array(be*3));l(this,"sizes",new Float32Array(be));l(this,"shapes",new Float32Array(be));l(this,"alphas",new Float32Array(be));l(this,"geometry");l(this,"cursor",0);l(this,"activeCount",0);for(let s=0;s<be;s++)this.slots.push({active:!1,age:0,life:1,px:0,py:-999,pz:0,vx:0,vy:0,vz:0,gravity:5,drag:0,size:.08,r:1,g:1,b:1,shape:0,maxAlpha:1}),this.positions[s*3+1]=-999;this.geometry=new Ee,this.geometry.setAttribute("position",new de(this.positions,3)),this.geometry.setAttribute("aVel",new de(this.velocities,3)),this.geometry.setAttribute("color",new de(this.colors,3)),this.geometry.setAttribute("aSize",new de(this.sizes,1)),this.geometry.setAttribute("aShape",new de(this.shapes,1)),this.geometry.setAttribute("aAlpha",new de(this.alphas,1));for(const s of["position","aVel","color","aSize","aShape","aAlpha"])this.geometry.getAttribute(s).setUsage(as);const e=new le({transparent:!0,depthWrite:!1,vertexColors:!0,uniforms:{uScale:{value:420}},vertexShader:`
        attribute vec3 aVel;
        attribute float aSize;
        attribute float aShape;
        attribute float aAlpha;
        varying vec3 vColor;
        varying float vShape;
        varying float vAlpha;
        varying vec2 vDir;
        varying float vStretch;
        uniform float uScale;
        void main() {
          vColor = color;
          vShape = aShape;
          vAlpha = aAlpha;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vec4 c0 = projectionMatrix * mv;
          vec4 c1 = projectionMatrix * (modelViewMatrix * vec4(position + aVel * 0.035, 1.0));
          float aspect = projectionMatrix[1][1] / projectionMatrix[0][0];
          vec2 d = (c1.xy / c1.w - c0.xy / c0.w) * vec2(aspect, 1.0);
          float len = length(d);
          vDir = len > 1e-5 ? d / len : vec2(0.0, 1.0);
          // Only droplets & chunks streak; soft puffs and sparkles stay round
          float canStretch = (aShape < 0.5 || abs(aShape - 2.0) < 0.5) ? 1.0 : 0.0;
          vStretch = 1.0 + clamp(len * 22.0, 0.0, 2.2) * canStretch;
          gl_PointSize = max(1.0, aSize * vStretch * (uScale / max(0.5, -mv.z)));
          gl_Position = c0;
        }
      `,fragmentShader:`
        varying vec3 vColor;
        varying float vShape;
        varying float vAlpha;
        varying vec2 vDir;
        varying float vStretch;
        float h(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
        void main() {
          vec2 c = (gl_PointCoord - 0.5) * 2.0;
          c.y = -c.y;
          vec2 local = vec2(dot(c, vDir), dot(c, vec2(-vDir.y, vDir.x)) * vStretch);
          float d = length(local);
          if (d > 1.0) discard;
          vec3 col = vColor;
          float a = 0.0;
          if (vShape < 0.5) {
            // Silky fluid water streak/teardrop (no dark dotty outlines!)
            float soft = smoothstep(1.0, 0.15, d);
            float core = smoothstep(0.65, 0.0, d);
            col = mix(vColor, vec3(1.15, 1.25, 1.32), core * 0.65);
            a = soft * (0.35 + core * 0.52);
          } else if (vShape < 1.5) {
            float ax = abs(c.x);
            float ay = abs(c.y);
            float cross = exp(-ay * 11.5) * exp(-ax * 2.4) + exp(-ax * 11.5) * exp(-ay * 2.4);
            a = clamp(cross + exp(-d * 5.2), 0.0, 1.0);
          } else if (vShape < 2.5) {
            // Crisp dark mud / rust flecks
            float ragged = 0.72 + h(floor(local * 3.0) + vColor.rg * 17.0) * 0.28;
            a = smoothstep(ragged, ragged - 0.14, d);
            col = vColor * (0.8 + smoothstep(0.2, -0.6, local.y - local.x) * 0.45);
          } else {
            a = smoothstep(1.0, 0.12, d) * (0.6 + 0.4 * smoothstep(0.9, 0.5, d));
          }
          a *= vAlpha;
          if (a < 0.01) discard;
          gl_FragColor = vec4(col, min(a, 0.95));
        }
      `});this.points=new lt(this.geometry,e),this.points.frustumCulled=!1}spawnBurst(e,s,t,i){const a=Es[t];for(let o=0;o<i;o++){const n=this.slots[this.cursor];this.cursor=(this.cursor+1)%be,n.active||this.activeCount++;const c=Je(a.speed[0],a.speed[1]);n.active=!0,n.age=0,n.shape=a.shape,n.life=Je(a.life[0],a.life[1]),n.gravity=a.gravity,n.drag=a.drag,n.size=Je(a.size[0],a.size[1]),n.maxAlpha=a.maxAlpha;const u=.88+Math.random()*.24;n.r=a.color[0]*u,n.g=a.color[1]*u,n.b=a.color[2]*u,n.px=e.x+(Math.random()-.5)*.08,n.py=e.y+(Math.random()-.5)*.08,n.pz=e.z+(Math.random()-.5)*.08,n.vx=s.x*c+(Math.random()-.5)*a.spread,n.vy=s.y*c+Math.random()*1.15*(t==="drip"?0:1),n.vz=s.z*c+(Math.random()-.5)*a.spread}}spawnCelebrationRing(e,s,t=52){const i=new S(0,1,0),a=new S;for(let o=0;o<t;o++){const n=Math.random()*Math.PI*2,c=Math.random()*s;a.set(e.x+Math.cos(n)*c,e.y+(Math.random()-.5)*s*1.15,e.z+Math.sin(n)*c),this.spawnBurst(a,i,"sparkle",1)}}spawnDustRing(e,s,t=26){const i=new S,a=new S;for(let o=0;o<t;o++){const n=o/t*Math.PI*2+Math.random()*.2;i.set(Math.cos(n),.25,Math.sin(n)).normalize(),a.set(e.x+Math.cos(n)*s,e.y+.04,e.z+Math.sin(n)*s),this.spawnBurst(a,i,"dust",1)}}update(e){if(this.activeCount===0)return;let s=0;for(let t=0;t<be;t++){const i=this.slots[t];if(!i.active)continue;if(i.age+=e,i.age>=i.life){i.active=!1,this.positions[t*3+1]=-999,this.sizes[t]=0,this.alphas[t]=0;continue}s++;const a=Math.max(0,1-i.drag*e);i.vx*=a,i.vz*=a,i.vy=i.vy*a-i.gravity*e,i.px+=i.vx*e,i.py+=i.vy*e,i.pz+=i.vz*e;const o=i.px*i.px+i.pz*i.pz<Is?Ls:Ds;i.py<o&&i.gravity>1&&(i.py=o,i.vy*=-.22,i.vx*=.55,i.vz*=.55);const n=i.age/i.life,c=t*3;if(this.positions[c]=i.px,this.positions[c+1]=i.py,this.positions[c+2]=i.pz,this.velocities[c]=i.vx,this.velocities[c+1]=i.vy,this.velocities[c+2]=i.vz,this.colors[c]=i.r,this.colors[c+1]=i.g,this.colors[c+2]=i.b,this.shapes[t]=i.shape,i.shape===ot){const u=Math.sin(n*Math.PI);this.sizes[t]=i.size*u,this.alphas[t]=u}else i.shape===Ne?(this.sizes[t]=i.size*(.6+n*.8),this.alphas[t]=i.maxAlpha*Math.sin(Math.min(1,n*1.4)*Math.PI*.5+Math.PI*.5*n)):(this.sizes[t]=i.size*(.55+.45*(1-n)),this.alphas[t]=Math.min(i.maxAlpha,(1-n)*1.6))}this.activeCount=s;for(const t of["position","aVel","color","aSize","aShape","aAlpha"])this.geometry.getAttribute(t).needsUpdate=!0}}const Fs=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,Gs=`
  precision highp float;
  varying vec2 vUv;
  uniform int uKind;
  uniform int uChannel;
  uniform float uSeed;
  uniform float uParam;
  uniform vec3 uA;
  uniform vec3 uB;
  uniform vec3 uC;
  uniform vec3 uD;

  float h21(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031 + uSeed * 0.0173);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }
  vec2 h22(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973) + uSeed * 0.0173);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.xx + p3.yz) * p3.zy);
  }
  float vnoise(vec2 uv, vec2 per) {
    vec2 f = uv * per;
    vec2 i = floor(f);
    vec2 t = f - i;
    vec2 i0 = mod(i, per);
    vec2 i1 = mod(i + 1.0, per);
    float a = h21(i0);
    float b = h21(vec2(i1.x, i0.y));
    float c = h21(vec2(i0.x, i1.y));
    float d = h21(i1);
    vec2 s = t * t * (3.0 - 2.0 * t);
    return mix(mix(a, b, s.x), mix(c, d, s.x), s.y);
  }
  float fbm(vec2 uv, vec2 per, int oct) {
    float s = 0.0;
    float a = 0.5;
    float n = 0.0;
    for (int o = 0; o < 7; o++) {
      if (o >= oct) break;
      s += vnoise(uv, per) * a;
      n += a;
      a *= 0.5;
      per *= 2.0;
    }
    return s / n;
  }
  // x = F1, y = F2, z = random id of nearest cell
  vec3 worley(vec2 uv, float per) {
    vec2 f = uv * per;
    vec2 i = floor(f);
    float f1 = 9.0;
    float f2 = 9.0;
    float id = 0.0;
    for (int y = -1; y <= 1; y++) {
      for (int x = -1; x <= 1; x++) {
        vec2 c = i + vec2(float(x), float(y));
        vec2 w = mod(c, per);
        vec2 d = c + h22(w) - f;
        float dd = dot(d, d);
        if (dd < f1) { f2 = f1; f1 = dd; id = h21(w + 7.0); }
        else if (dd < f2) { f2 = dd; }
      }
    }
    return vec3(sqrt(f1), sqrt(f2), id);
  }
  float rand1(float i) { return h21(vec2(i, 17.0)); }

  vec3 col = vec3(0.5);
  float hgt = 0.5;
  float rgh = 1.0;

  // ---------------------------------------------------------------- metals
  // uA lo, uB hi, uC tarnish, uParam: 1 = hammered
  void metal(vec2 uv) {
    float tarn = fbm(uv, vec2(4.0), 5);
    float brush = vnoise(uv, vec2(2.0, 256.0)) * 0.55 + vnoise(uv, vec2(4.0, 512.0)) * 0.3 + vnoise(uv, vec2(1.0, 1024.0)) * 0.15;
    col = mix(uA, uB, clamp(brush * 0.75 + (1.0 - tarn) * 0.45 - 0.1, 0.0, 1.0));
    float t = smoothstep(0.52, 0.78, tarn) * 0.5;
    col = mix(col, uC, t);
    hgt = 0.5 + (brush - 0.5) * 0.3;
    if (uParam > 0.5) {
      vec3 w = worley(uv, 16.0);
      float dimple = smoothstep(0.0, 0.75, w.x);
      hgt += (dimple - 0.6) * 0.45;
      col *= 0.94 + dimple * 0.1;
    }
    // Fine micro-scratches
    float scratch = smoothstep(0.93, 1.0, vnoise(uv * vec2(1.0, 0.25) + vec2(uv.y * 0.6, 0.0), vec2(64.0, 2.0)));
    col *= 1.0 + scratch * 0.12;
    rgh = 0.55 + t * 0.8 + (1.0 - brush) * 0.12 - scratch * 0.1;
  }

  // uA lo, uB hi, uC speck (cast iron / bronze)
  void castMetal(vec2 uv) {
    float mottle = fbm(uv, vec2(4.0), 5);
    float sand = vnoise(uv, vec2(256.0)) * 0.6 + vnoise(uv, vec2(512.0)) * 0.4;
    float pit = smoothstep(0.78, 0.92, vnoise(uv, vec2(128.0)));
    col = mix(uA, uB, clamp(mottle * 1.2 - 0.15 + (sand - 0.5) * 0.25, 0.0, 1.0));
    col = mix(col, uC, smoothstep(0.7, 0.85, fbm(uv, vec2(8.0), 3)) * 0.35);
    col *= 1.0 - pit * 0.35;
    hgt = 0.5 + (sand - 0.5) * 0.45 - pit * 0.35;
    rgh = 0.7 + mottle * 0.3;
  }

  // --------------------------------------------------------------- enamels
  // uA lo, uB hi, uC stripe, uD accent
  void enamel(vec2 uv) {
    float cloud = fbm(uv, vec2(4.0), 4);
    col = mix(uA, uB, cloud);
    float peel = vnoise(uv, vec2(64.0)) * 0.6 + vnoise(uv, vec2(128.0)) * 0.4;
    hgt = 0.5 + (peel - 0.5) * 0.12;
    float v = uv.y;
    float s1 = step(abs(v - 0.83), 0.012) + step(abs(v - 0.17), 0.012);
    float s2 = step(abs(v - 0.805), 0.004) + step(abs(v - 0.195), 0.004);
    if (s1 > 0.0) { col = uC; hgt += 0.18; }
    else if (s2 > 0.0) { col = uD; hgt += 0.1; }
    float chip = smoothstep(0.74, 0.77, fbm(uv, vec2(8.0), 3));
    col = mix(col, vec3(0.17, 0.165, 0.17), chip);
    hgt -= chip * 0.3;
    rgh = 0.55 + chip * 0.45 + (1.0 - cloud) * 0.08;
  }

  void ceramic(vec2 uv) {
    vec3 glaze = vec3(0.965, 0.937, 0.875);
    vec3 glazeWarm = vec3(0.914, 0.863, 0.753);
    vec3 cobalt = vec3(0.086, 0.247, 0.502);
    vec3 cobaltDeep = vec3(0.047, 0.153, 0.353);
    vec3 gold = vec3(0.831, 0.604, 0.208);
    col = mix(glaze, glazeWarm, fbm(uv, vec2(4.0), 4) * 0.7);
    float pool = fbm(uv, vec2(16.0), 3);
    vec3 paint = mix(cobalt, cobaltDeep, clamp(pool * 1.3 - 0.2, 0.0, 1.0));
    float v = uv.y;
    float band = step(0.848, v) * step(v, 0.914) + step(0.086, v) * step(v, 0.152);
    col = mix(col, paint, band);
    col = mix(col, gold, step(abs(v - 0.823), 0.009) + step(abs(v - 0.177), 0.009));
    float cu = fract(uv.x * 8.0);
    float dd = abs(cu - 0.5) / 0.47 + abs(v - 0.5) / 0.242;
    col = mix(col, paint, step(abs(dd - 1.0), 0.05 + pool * 0.02));
    float rr = length(vec2((cu - 0.5) * 64.0, (v - 0.5) * 512.0));
    col = mix(col, gold, step(rr, 11.0));
    col = mix(col, paint, step(abs(rr - 19.0), 1.8));
    vec3 w = worley(uv, 16.0);
    float c = smoothstep(0.06, 0.0, w.y - w.x) * 0.42;
    col = mix(col, vec3(0.61, 0.52, 0.39), c);
    hgt = 0.5 - c * 0.25;
    rgh = 0.5 + c * 0.6 + vnoise(uv, vec2(32.0)) * 0.1;
  }

  // ------------------------------------------------------------------ wood
  // uA light, uB dark, uParam = plank count
  void wood(vec2 uv) {
    float planks = uParam;
    float pv = uv.y * planks;
    float pi = floor(pv);
    float lv = pv - pi;
    float off = rand1(pi * 7.0 + 3.0);
    float warp = fbm(vec2(fract(uv.x + off), uv.y), vec2(2.0, 8.0), 4);
    vec3 w = worley(uv, 4.0);
    float knot = step(w.z, 0.34) * smoothstep(0.22, 0.0, w.x);
    float t = uv.y * 22.0 + warp * 5.0 + off * 13.0 + knot * 3.0;
    float ring = fract(t);
    float late = smoothstep(0.62, 0.92, ring) * (1.0 - smoothstep(0.94, 1.0, ring));
    float fibre = vnoise(uv, vec2(8.0, 256.0)) * 0.5 + vnoise(uv, vec2(16.0, 512.0)) * 0.3 + vnoise(uv, vec2(32.0, 1024.0)) * 0.2;
    float pores = smoothstep(0.7, 0.9, vnoise(uv, vec2(64.0, 512.0))) * late;
    float tint = (rand1(pi * 13.0 + 1.0) - 0.5) * 0.18;
    col = mix(uA, uB, clamp(late * 0.75 + (fibre - 0.5) * 0.5 + 0.2 + tint, 0.0, 1.0));
    col = mix(col, uB * 0.8, knot * 0.65);
    col *= 1.0 - pores * 0.25;
    float wear = smoothstep(0.62, 0.8, fbm(uv, vec2(4.0), 4));
    col *= 1.0 + wear * 0.12;
    hgt = 0.55 - late * 0.18 + (fibre - 0.5) * 0.22 - knot * 0.1 - pores * 0.1;
    rgh = 0.82 + late * 0.12 - wear * 0.15;
    if (planks > 1.5) {
      float e = min(lv, 1.0 - lv) / planks;
      if (e < 0.0035) { col = vec3(0.12, 0.07, 0.03); hgt = 0.0; rgh = 1.0; }
      else { hgt *= smoothstep(0.0035, 0.012, e) * 0.4 + 0.6; }
    }
  }

  // ----------------------------------------------------------------- stone
  void marble(vec2 uv) {
    float f = fbm(uv, vec2(4.0), 5);
    col = mix(vec3(0.957, 0.941, 0.906), vec3(0.886, 0.863, 0.812), f * 0.9);
    float t = uv.x * 2.0 + uv.y * 2.0 + f * 3.4;
    float v1 = pow(1.0 - abs(sin(t * 3.14159265)), 14.0);
    float t2 = uv.x * 4.0 - uv.y * 2.0 + fbm(uv, vec2(4.0), 4) * 2.2;
    float v2 = pow(1.0 - abs(sin(t2 * 3.14159265)), 26.0);
    col = mix(col, vec3(0.498, 0.522, 0.565), v1 * 0.75);
    col = mix(col, vec3(0.722, 0.592, 0.353), v2 * 0.55);
    hgt = 0.5 - v1 * 0.06;
    rgh = 0.55 + v1 * 0.3;
  }

  void plaster(vec2 uv) {
    float blot = fbm(uv, vec2(4.0), 5);
    float trowel = vnoise(uv, vec2(8.0, 16.0)) * 0.6 + vnoise(uv, vec2(16.0, 32.0)) * 0.4;
    float sand = vnoise(uv, vec2(256.0)) * 0.6 + vnoise(uv, vec2(512.0)) * 0.4;
    col = mix(vec3(0.949, 0.886, 0.776), vec3(0.851, 0.749, 0.596), clamp(blot * 1.25 - 0.25 + (trowel - 0.5) * 0.3, 0.0, 1.0));
    col *= 0.97 + sand * 0.06;
    hgt = 0.55 + (trowel - 0.5) * 0.35 + (sand - 0.5) * 0.12;
    rgh = 0.92 + sand * 0.08;
    vec3 w = worley(uv, 8.0);
    float ck = smoothstep(0.022, 0.0, w.y - w.x) * smoothstep(0.62, 0.74, fbm(uv, vec2(4.0), 3));
    col = mix(col, vec3(0.55, 0.45, 0.33), ck * 0.5);
    hgt -= ck * 0.3;
    // Damp water stains running down
    float drip = smoothstep(0.62, 0.8, fbm(uv, vec2(16.0, 2.0), 3)) * smoothstep(0.5, 0.75, blot);
    col *= 1.0 - drip * 0.12;
    // Fallen stucco revealing terracotta brick
    float expo = smoothstep(0.29, 0.25, blot);
    if (expo > 0.0) {
      float row = floor(uv.y * 48.0);
      float bu = uv.x * 24.0 + mod(row, 2.0) * 0.5;
      float lu = fract(bu);
      float lv = uv.y * 48.0 - row;
      float isMortar = max(step(lu, 0.06), step(lv, 0.14));
      float bt = rand1(row * 31.0 + floor(bu));
      vec3 brick = mix(vec3(0.706, 0.384, 0.239), vec3(0.498, 0.239, 0.133), step(0.5, bt));
      brick *= 0.9 + sand * 0.2;
      vec3 bc = mix(brick, vec3(0.804, 0.733, 0.612), isMortar);
      col = mix(col, bc, expo);
      hgt = mix(hgt, mix(0.22, 0.05, isMortar), expo);
      rgh = mix(rgh, 1.0, expo);
      float lip = smoothstep(0.0, 0.25, expo) * smoothstep(1.0, 0.6, expo);
      col *= 1.0 - lip * 0.18;
    }
  }

  void stoneTile(vec2 uv) {
    vec2 t = uv * 4.0;
    vec2 ti = floor(t);
    vec2 l = t - ti;
    float id = ti.x + ti.y * 4.0;
    float tint = rand1(id * 17.0 + 5.0);
    float grain = fbm(uv, vec2(8.0), 5);
    float speck = vnoise(uv, vec2(512.0));
    col = mix(vec3(0.812, 0.749, 0.624), vec3(0.659, 0.592, 0.478), clamp(tint * 0.7 + (grain - 0.5) * 0.9, 0.0, 1.0));
    col *= 0.94 + speck * 0.12;
    float e = min(min(l.x, 1.0 - l.x), min(l.y, 1.0 - l.y)) + (vnoise(uv, vec2(64.0)) - 0.5) * 0.02;
    hgt = 0.35 + smoothstep(0.015, 0.07, e) * 0.5 + (grain - 0.5) * 0.18;
    rgh = 0.85 + speck * 0.15;
    if (e < 0.015) {
      col = vec3(0.435, 0.376, 0.302) * (0.85 + speck * 0.3);
      hgt = 0.08;
      rgh = 1.0;
    } else {
      float centre = smoothstep(0.08, 0.5, e);
      col *= 0.9 + centre * 0.12;
      rgh -= centre * 0.18;
      if (rand1(id * 3.0 + 11.0) > 0.6) {
        vec3 w = worley(uv, 8.0);
        float ck = smoothstep(0.025, 0.0, w.y - w.x);
        col *= 1.0 - ck * 0.45;
        hgt -= ck * 0.25;
      }
    }
  }

  void turntable(vec2 uv) {
    vec2 d = uv - 0.5;
    float r = length(d) * 2.0;
    float ang = atan(d.y, d.x);
    float lathe = vnoise(vec2(r * 0.7, 0.5), vec2(512.0, 1.0)) * 0.7 + vnoise(vec2(r * 0.7, 0.3), vec2(128.0, 1.0)) * 0.3;
    col = mix(vec3(0.361, 0.392, 0.439), vec3(0.663, 0.698, 0.741), clamp(0.75 - r * 0.35 + (lathe - 0.5) * 0.55, 0.0, 1.0));
    hgt = 0.5 + (lathe - 0.5) * 0.35;
    for (int k = 0; k < 3; k++) {
      float gr = 0.28 + float(k) * 0.3;
      float g = smoothstep(0.012, 0.0, abs(r - gr));
      col *= 1.0 - g * 0.45;
      hgt -= g * 0.4;
    }
    float sector = fract(ang / 6.2831853 * 8.0 + 8.0);
    float chan = smoothstep(0.03, 0.0, abs(sector - 0.5) * r) * smoothstep(0.12, 0.18, r) * smoothstep(0.92, 0.86, r);
    col *= 1.0 - chan * 0.5;
    hgt -= chan * 0.45;
    vec3 w = worley(uv, 8.0);
    float ring = smoothstep(0.05, 0.0, abs(w.x - 0.22)) * step(0.5, w.z) * 0.5;
    col = mix(col, vec3(0.788, 0.761, 0.678), ring * 0.35);
    rgh = 0.75 + ring * 0.5 + (1.0 - lathe) * 0.1;
  }

  void rubber(vec2 uv) {
    float by = floor(uv.y * 18.0);
    float bu = uv.x * 12.0 + mod(by, 2.0) * 0.43;
    float lu = fract(bu);
    float lv = uv.y * 18.0 - by;
    float block = step(0.12, lu) * step(lu, 0.88) * step(0.18, lv) * step(lv, 0.82);
    float grit = vnoise(uv, vec2(256.0));
    col = mix(vec3(0.071, 0.078, 0.094), vec3(0.145, 0.161, 0.184), block) * (0.9 + grit * 0.2);
    hgt = mix(0.12, 0.75 + grit * 0.08, block);
    rgh = 0.85 + grit * 0.15;
  }

  void glass(vec2 uv) {
    float smudge = fbm(uv, vec2(4.0), 4);
    col = mix(vec3(0.902, 0.965, 0.984), vec3(0.965, 0.988, 1.0), smudge);
    rgh = 0.35 + smoothstep(0.55, 0.8, smudge) * 0.6;
  }

  vec3 toLinear(vec3 c) {
    c = clamp(c, 0.0, 1.0);
    return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(0.04045, c));
  }

  void main() {
    vec2 uv = vUv;
    if (uKind == 0) metal(uv);
    else if (uKind == 1) castMetal(uv);
    else if (uKind == 2) enamel(uv);
    else if (uKind == 3) ceramic(uv);
    else if (uKind == 4) wood(uv);
    else if (uKind == 5) marble(uv);
    else if (uKind == 6) plaster(uv);
    else if (uKind == 7) stoneTile(uv);
    else if (uKind == 8) turntable(uv);
    else if (uKind == 9) rubber(uv);
    else glass(uv);

    if (uChannel == 0) gl_FragColor = vec4(toLinear(col), 1.0);
    else if (uChannel == 1) gl_FragColor = vec4(vec3(clamp(hgt, 0.0, 1.0)), 1.0);
    else gl_FragColor = vec4(vec3(clamp(rgh, 0.0, 1.0)), 1.0);
  }
`,_s={brass:{kind:0,size:512,repeat:1,param:1,colors:["#c58f2c","#f6d983","#6b4a18"]},bronze:{kind:1,size:512,repeat:1,colors:["#7d4721","#cf9358","#3c6b55"]},copper:{kind:0,size:512,repeat:1,param:0,colors:["#a9502a","#f2a275","#5c2412"]},chrome:{kind:0,size:256,repeat:1,param:0,colors:["#c3ccd6","#fbfdff","#8e98a4"]},darkIron:{kind:1,size:256,repeat:1,colors:["#262b32","#4f5862","#6b3a22"]},crimsonEnamel:{kind:2,size:512,repeat:1,colors:["#9c141d","#d93434","#f8e6be","#d99d30"]},tealEnamel:{kind:2,size:512,repeat:1,colors:["#0d5b66","#22a0ad","#f2cf78","#f6ecd0"]},cobaltCeramic:{kind:3,size:1024,repeat:1},oakWood:{kind:4,size:512,repeat:1,param:1,colors:["#a8713f","#5c3519"]},benchOak:{kind:4,size:1024,repeat:2,param:4,colors:["#bb8550","#6e4321"]},marble:{kind:5,size:512,repeat:1},glass:{kind:10,size:128,repeat:1},rubber:{kind:9,size:256,repeat:1},courtyardPlaster:{kind:6,size:1024,repeat:3},stoneTile:{kind:7,size:1024,repeat:6},turntableSteel:{kind:8,size:1024,repeat:1}};let nt=null;const Tt=new Map;function Us(p){const e=new le({vertexShader:Fs,fragmentShader:Gs,depthTest:!1,depthWrite:!1,uniforms:{uKind:{value:0},uChannel:{value:0},uSeed:{value:0},uParam:{value:0},uA:{value:new Q},uB:{value:new Q},uC:{value:new Q},uD:{value:new Q}}}),s=new M(new pe(2,2),e);s.frustumCulled=!1;const t=new ct;t.add(s),nt={renderer:p,scene:t,camera:new os,material:e}}function He(p,e){const s=parseInt((e??"#808080").slice(1),16);p.setRGB((s>>16&255)/255,(s>>8&255)/255,(s&255)/255,ns)}function Ws(p,e){if(!nt)throw new Error("initTextureBaker() must run before getPBRTextures()");const{renderer:s,scene:t,camera:i,material:a}=nt,o=a.uniforms;o.uKind.value=e.kind,o.uParam.value=e.param??0,o.uSeed.value=p.length*41.3+p.charCodeAt(0)*1.93+p.charCodeAt(1)*.71;const n=e.colors??["#808080"];He(o.uA.value,n[0]),He(o.uB.value,n[1]),He(o.uC.value,n[2]),He(o.uD.value,n[3]);const c=s.getRenderTarget(),u=Math.min(8,s.capabilities.getMaxAnisotropy()),h=v=>{const m=new Pe(e.size,e.size,{depthBuffer:!1,generateMipmaps:!0,minFilter:ls,magFilter:ze,wrapS:qe,wrapT:qe,anisotropy:u,colorSpace:v===0?Gt:rs});return o.uChannel.value=v,s.setRenderTarget(m),s.render(t,i),m.texture.repeat.set(e.repeat,e.repeat),m.texture},d={map:h(0),bumpMap:h(1),roughnessMap:h(2)};return s.setRenderTarget(c),d}function Be(p){const e=Tt.get(p);if(e)return e;const s=Ws(p,_s[p]);return Tt.set(p,s),s}const Os=`
  #include <common>
  varying float vLocalY;
`,Vs=`
  #include <begin_vertex>
  vLocalY = position.y;
`,Hs=`
  #include <common>
  varying float vLocalY;
  uniform sampler2D uDirtMask;
  uniform sampler2D uWetMask;
  uniform vec3 uMudColor;
  uniform vec3 uMudDark;
  uniform vec3 uRustColor;
  uniform float uRustGloss;
  uniform float uPorosity;
  uniform float uRadarPulse;
  uniform float uCleanSweep;
  uniform float uTime;
  uniform float uPreviewSplit;
  uniform float uViewportWidth;
  uniform vec2 uInitialDirt;

  float grimeHash(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }
  float grimeNoise(vec2 uv) {
    vec2 i = floor(uv);
    vec2 f = fract(uv);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(grimeHash(i), grimeHash(i + vec2(1.0, 0.0)), u.x),
      mix(grimeHash(i + vec2(0.0, 1.0)), grimeHash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }
  // x = distance to cell border (F2 - F1), y = F1
  vec2 grimeCells(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    float f1 = 8.0;
    float f2 = 8.0;
    for (int y = -1; y <= 1; y++) {
      for (int x = -1; x <= 1; x++) {
        vec2 g = vec2(float(x), float(y));
        vec2 o = vec2(grimeHash(i + g), grimeHash(i + g + 19.7));
        vec2 r = g + o - f;
        float d = dot(r, r);
        if (d < f1) { f2 = f1; f1 = d; } else if (d < f2) { f2 = d; }
      }
    }
    return vec2(sqrt(f2) - sqrt(f1), sqrt(f1));
  }
`,Ns=`
  #include <map_fragment>
  vec4 ggMask = texture2D(uDirtMask, vMapUv);
  float ggWet = texture2D(uWetMask, vMapUv).r;
  float ggN1 = grimeNoise(vMapUv * 36.0);
  float ggN2 = grimeNoise(vMapUv * 88.0);
  float ggN3 = grimeNoise(vMapUv * 150.0);
  float ggCrumb = ggN1 * 0.54 + ggN2 * 0.32 + ggN3 * 0.14;
  vec3 ggBase = diffuseColor.rgb;

  // Live 3D Before/After split-curtain preview (left of curtain = original grimy state!)
  if (uPreviewSplit > 0.001) {
    float screenX = gl_FragCoord.x / max(1.0, uViewportWidth);
    if (screenX < uPreviewSplit) {
      float simM = clamp(uInitialDirt.x * (0.48 + ggN1 * 0.65), 0.0, 1.0);
      float simR = uInitialDirt.y > 0.02 ? clamp(uInitialDirt.y * smoothstep(0.18, 0.85, ggN2), 0.0, 1.0) : 0.0;
      ggMask = vec4(simM, simR, 0.0, 0.0);
      ggWet = 0.0;
    }
  }

  // ---- Mud: thin stain film -> thick dusty crust with dry cracks
  float ggMudRaw = ggMask.r + (ggCrumb - 0.5) * 0.24 * step(0.01, ggMask.r);
  float ggMud = smoothstep(0.02, 0.26, ggMudRaw);
  float ggThick = smoothstep(0.34, 0.78, ggMudRaw);
  vec2 ggCell = grimeCells(vMapUv * 24.0 + ggN1 * 0.6);
  float ggCrack = (1.0 - smoothstep(0.0, 0.06 + ggN2 * 0.04, ggCell.x)) * ggThick * (1.0 - ggWet);
  vec3 ggDry = mix(uMudColor * 0.7, uMudColor * 1.35, ggCrumb);
  ggDry *= 0.88 + smoothstep(0.0, 0.5, ggCell.y) * 0.18; // domed crust flakes
  vec3 ggWetMud = uMudDark * (0.75 + ggCrumb * 0.55);
  vec3 ggStain = mix(ggBase * 0.5, uMudDark * 1.6, 0.85);
  vec3 ggMudCol = mix(ggStain, ggDry, ggThick);
  ggMudCol = mix(ggMudCol, ggWetMud, ggWet * 0.85);
  ggMudCol *= 1.0 - ggCrack * 0.7;

  // ---- Rust / moss / verdigris / tar: pitted multi-tone crust + bleed halo
  float ggRustRaw = ggMask.g + (ggCrumb - 0.5) * 0.28 * step(0.01, ggMask.g);
  float ggRust = smoothstep(0.08, 0.45, ggRustRaw);
  float ggHalo = smoothstep(0.0, 0.12, ggMask.g) * (1.0 - ggRust);
  float ggFlake = smoothstep(0.55, 0.8, grimeNoise(vMapUv * 70.0 + 3.1));
  vec3 ggRustCol = mix(uRustColor * 0.38, uRustColor * 1.55, ggCrumb);
  ggRustCol = mix(ggRustCol, uRustColor * vec3(1.5, 1.25, 0.8), ggFlake * 0.45);
  ggRustCol *= 0.8 + ggN3 * 0.35;

  // ---- Active foam: dense bubble cells that slowly pop & drift
  float ggFoam = smoothstep(0.05, 0.55, ggMask.b);
  vec2 ggBub = grimeCells(vMapUv * 75.0 + vec2(0.0, uTime * 0.12));
  float ggBubbleRim = smoothstep(0.02, 0.12, ggBub.x) * (1.0 - smoothstep(0.12, 0.3, ggBub.x));
  float ggBubbleDome = 1.0 - smoothstep(0.0, 0.55, ggBub.y);
  vec3 ggFoamCol = vec3(0.92, 0.96, 1.0) * (0.86 + ggBubbleDome * 0.16);
  ggFoamCol = mix(ggFoamCol, ggRustCol * 1.6 + 0.25, ggRust * 0.3);
  ggFoamCol = mix(ggFoamCol, uMudColor * 1.6 + 0.2, ggMud * 0.22);

  // ---- Compose
  float ggPolish = ggMask.a;
  diffuseColor.rgb *= 1.0 + ggPolish * 0.16;
  diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * mix(vec3(1.0), uRustColor * 2.2, 0.55), ggHalo * 0.6);
  diffuseColor.rgb = mix(diffuseColor.rgb, ggRustCol, ggRust);
  diffuseColor.rgb = mix(diffuseColor.rgb, ggMudCol, ggMud);
  // Wet darkening of porous surfaces
  diffuseColor.rgb *= 1.0 - ggWet * (0.12 + uPorosity * 0.28) * (1.0 - ggMud);
  diffuseColor.rgb = mix(diffuseColor.rgb, ggFoamCol, ggFoam * 0.94);

  // ---- Smooth glossy water sheen & gentle vertical sheet-flow (zero noisy pixel speckles!)
  float ggFlow = grimeNoise(vec2(vMapUv.x * 26.0, vMapUv.y * 6.0 + uTime * 0.55));
  float ggSheen = ggWet * (0.72 + ggFlow * 0.28) * (1.0 - ggFoam);
`,$s=`
  #include <roughnessmap_fragment>
  float ggDirtTotal = clamp(ggMud + ggRust, 0.0, 1.0);
  roughnessFactor = mix(roughnessFactor, mix(0.96, 0.42, uRustGloss), ggRust);
  roughnessFactor = mix(roughnessFactor, mix(0.96, 0.34, ggWet), ggMud);
  roughnessFactor *= mix(1.0, 0.48, ggPolish * (1.0 - ggDirtTotal));
  // Silky smooth wet clearcoat gloss on freshly washed metal/glass/ceramic
  roughnessFactor = mix(roughnessFactor, 0.10, ggSheen * (1.0 - ggDirtTotal * 0.7) * 0.85);
  roughnessFactor = mix(roughnessFactor, 0.24, ggFoam);
`,qs=`
  #include <metalnessmap_fragment>
  float ggCover = clamp(smoothstep(0.0, 0.6, ggMud) + ggRust * 1.1 + ggFoam * 0.95, 0.0, 1.0);
  metalnessFactor *= (1.0 - ggCover);
`,Xs=`
  #include <normal_fragment_maps>
  // Smooth organic relief for mud, rust & foam only — keep clean wet brass razor-smooth!
  float ggReliefH = ggMud * (0.22 + ggThick * (0.45 + ggCrumb * 0.7)) - ggCrack * 0.45
    + ggRust * (0.4 + ggCrumb * 0.8 + ggFlake * 0.32)
    + ggFoam * (0.26 + ggBubbleDome * 0.48);
  if (ggMud + ggRust + ggFoam > 0.02) {
    vec3 ggDPosX = dFdx(vViewPosition);
    vec3 ggDPosY = dFdy(vViewPosition);
    float ggDHX = dFdx(ggReliefH);
    float ggDHY = dFdy(ggReliefH);
    vec3 ggSurfGrad = cross(ggDPosY, normal) * ggDHX + cross(normal, ggDPosX) * ggDHY;
    float ggInvDet = 1.0 / max(1e-5, abs(dot(ggDPosX, cross(ggDPosY, normal))));
    normal = normalize(normal - ggSurfGrad * ggInvDet * 0.055);
  }
`,Ys=`
  #include <emissivemap_fragment>
  float ggAnyDirt = smoothstep(0.04, 0.24, max(ggMask.r, ggMask.g));
  float ggWave = 0.52 + 0.48 * sin(uTime * 9.0 + vMapUv.y * 24.0);
  totalEmissiveRadiance += vec3(1.65, 0.58, 0.06) * uRadarPulse * ggAnyDirt * ggWave;
  if (uCleanSweep > 0.001) {
    float sweepPos = (1.0 - uCleanSweep) * 2.4 - 0.2;
    float band = exp(-pow((vLocalY - sweepPos) * 4.5, 2.0));
    totalEmissiveRadiance += vec3(1.5, 1.35, 0.85) * band * sin(uCleanSweep * 3.14159);
  }
`,H=256,ge=64,js=.2,Qs={rust:10237456,moss:3828255,verdigris:2787955,tar:1315350,paint:4751998,grease:1709844},Ks=new Set(["wood","stone","ceramic","rubber"]);function Zs(p,e,s){const t=Math.floor(p),i=Math.floor(e),a=p-t,o=e-i,n=(w,y)=>{const C=Math.sin(w*127.1+y*311.7+s*74.7)*43758.5453;return C-Math.floor(C)},c=a*a*(3-2*a),u=o*o*(3-2*o),h=n(t,i),d=n(t+1,i),v=n(t,i+1),m=n(t+1,i+1);return h+(d-h)*c+(v-h)*u+(h-d-v+m)*c*u}function St(p,e,s){let t=0,i=.5,a=1;for(let o=0;o<3;o++)t+=Zs(p*a,e*a,s+o*19.3)*i,a*=2.15,i*=.5;return t}class Js{constructor(e){l(this,"id");l(this,"name");l(this,"surfaceType");l(this,"grimeType");l(this,"mesh");l(this,"material");l(this,"baseMetalness");l(this,"baseRoughness");l(this,"mud");l(this,"rust");l(this,"foam");l(this,"polish");l(this,"areaWeight");l(this,"initialDirtSum",0);l(this,"currentDirtSum",0);l(this,"totalAreaWeight",0);l(this,"polishSum",0);l(this,"dirtyVisual",!1);l(this,"hasActiveFoam",!1);l(this,"cleaned",!1);l(this,"cleanProgress",0);l(this,"polishProgress",0);l(this,"cleanSweepTimer",0);l(this,"popScaleTimer",0);l(this,"maskBytes");l(this,"maskTexture");l(this,"wet",new Float32Array(ge*ge));l(this,"wetBytes",new Uint8Array(ge*ge));l(this,"wetTexture");l(this,"anyWet",!1);l(this,"wetSyncAccum",0);l(this,"uniforms");l(this,"uvScaleFactor",1);this.id=e.id,this.name=e.name,this.surfaceType=e.surfaceType,this.grimeType=e.rustType,this.baseMetalness=e.metalness,this.baseRoughness=e.roughness;const s=H*H;this.mud=new Float32Array(s),this.rust=new Float32Array(s),this.foam=new Float32Array(s),this.polish=new Float32Array(s),this.areaWeight=new Float32Array(s),this.maskBytes=new Uint8Array(s*4),this.computeAreaWeights(e.geometry),e.geometry.computeBoundingBox();const t=e.geometry.boundingBox,i=new S;t.getSize(i);const a=Math.max(.45,Math.cbrt(Math.max(.08,i.x*i.y+i.y*i.z+i.x*i.z)));this.uvScaleFactor=Math.min(1.75,Math.max(.75,1.25/a));const o=(e.seedOffset??1)*37.3+e.id.length*11.7;let n=0;for(let u=0;u<H;u++)for(let h=0;h<H;h++){const d=u*H+h,v=h/H*7,m=u/H*7,w=St(v,m,o),y=St(v*1.7+9.2,m*1.7+3.7,o+51),C=Math.min(1,Math.max(.42,.42+(w-.32)*1.8)),T=e.mudIntensity>.01?Math.min(1,e.mudIntensity*C):0;let b=0;if(e.rustIntensity>.01){const k=e.rustIntensity*Math.min(1,Math.max(0,(y-.2)*1.95));b=k>.12?Math.min(1,k):0}this.mud[d]=T,this.rust[d]=b,n+=(T+b*1.35)*this.areaWeight[d]}if(n<.001){n=0;for(let u=0;u<s;u++)this.mud[u]=Math.max(this.mud[u],.8),n+=this.mud[u]*this.areaWeight[u]}this.initialDirtSum=Math.max(.001,n),this.currentDirtSum=this.initialDirtSum,this.maskTexture=new gt(this.maskBytes,H,H,cs,vt),this.maskTexture.minFilter=ze,this.maskTexture.magFilter=ze,this.maskTexture.wrapS=wt,this.maskTexture.wrapT=wt,this.maskTexture.flipY=!1,this.maskTexture.premultiplyAlpha=!1,this.maskTexture.generateMipmaps=!1,this.wetTexture=new gt(this.wetBytes,ge,ge,hs,vt),this.wetTexture.minFilter=ze,this.wetTexture.magFilter=ze,this.wetTexture.generateMipmaps=!1,this.wetTexture.unpackAlignment=1,this.wetTexture.needsUpdate=!0,this.uniforms={uDirtMask:{value:this.maskTexture},uWetMask:{value:this.wetTexture},uRustGloss:{value:e.rustType==="tar"||e.rustType==="grease"?1:0},uPorosity:{value:Ks.has(e.surfaceType)?1:0},uMudColor:{value:new Q(6247750)},uMudDark:{value:new Q(2168848)},uRustColor:{value:new Q(Qs[e.rustType])},uRadarPulse:{value:0},uCleanSweep:{value:0},uTime:{value:0},uPreviewSplit:{value:0},uViewportWidth:{value:window.innerWidth*(window.devicePixelRatio||1)},uInitialDirt:{value:new ee(e.mudIntensity,e.rustIntensity)}};const c=Be(e.materialStyle);this.material=new _t({map:c.map,bumpMap:c.bumpMap,bumpScale:e.bumpScale??.018,roughnessMap:c.roughnessMap,metalness:e.metalness,roughness:e.roughness,clearcoat:1,clearcoatRoughness:.08,transparent:e.transparent??!1,opacity:e.opacity??1,envMapIntensity:1.85}),this.material.customProgramCacheKey=()=>"grime_gleam_clearcoat_v6",this.material.onBeforeCompile=u=>{Object.assign(u.uniforms,this.uniforms),u.vertexShader=u.vertexShader.replace("#include <common>",Os).replace("#include <begin_vertex>",Vs),u.fragmentShader=u.fragmentShader.replace("#include <common>",Hs).replace("#include <map_fragment>",Ns).replace("#include <roughnessmap_fragment>",$s).replace("#include <metalnessmap_fragment>",qs).replace("#include <normal_fragment_maps>",Xs).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
          #ifdef USE_CLEARCOAT
            material.clearcoat = clamp((1.0 - ggDirtTotal * 0.92) * (0.28 + ggSheen * 0.72 + ggPolish * 0.55) * (1.0 - ggFoam * 0.85), 0.0, 1.0);
            material.clearcoatRoughness = mix(0.24, 0.04, clamp(ggSheen * 0.9 + ggPolish * 0.6, 0.0, 1.0));
          #endif`).replace("#include <emissivemap_fragment>",Ys)},this.mesh=new M(e.geometry,this.material),this.mesh.name=e.id,this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.userData.cleanablePart=this,this.syncTexture()}setPreviewSplit(e,s){this.uniforms.uPreviewSplit.value=e,this.uniforms.uViewportWidth.value=Math.max(1,s)}applyFinishCoat(e){this.surfaceType==="glass"||this.surfaceType==="rubber"||(e==="original"?(this.material.color.setHex(16777215),this.material.metalness=this.baseMetalness,this.material.roughness=this.baseRoughness):e==="gold"?(this.material.color.setHex(16768901),this.material.metalness=Math.max(this.baseMetalness,.92),this.material.roughness=Math.min(this.baseRoughness,.16)):e==="platinum"?(this.material.color.setHex(14477042),this.material.metalness=Math.max(this.baseMetalness,.94),this.material.roughness=Math.min(this.baseRoughness,.14)):e==="emerald"?(this.material.color.setHex(7268279),this.material.metalness=Math.max(this.baseMetalness*.75,.48),this.material.roughness=Math.min(this.baseRoughness,.16)):e==="obsidian"&&(this.material.color.setHex(5398645),this.material.metalness=Math.max(this.baseMetalness,.88),this.material.roughness=Math.min(this.baseRoughness,.18)),this.cleanSweepTimer=1)}applyTool(e,s,t,i,a,o,n,c="standard"){const u=e.x*H,h=e.y*H,d=n?1.9:1,v=s==="water"?c==="wide"?1.38:c==="pinpoint"?.62:1:1,m=s==="water"?c==="wide"?.78:c==="pinpoint"?1.72:1:1;let w=46;s==="foam"||s==="stripper"?w=54:s==="turbo"?w=40:s==="laser"?w=34:s==="polish"&&(w=50);const y=w*i*v*this.uvScaleFactor*(n?1.2:1),C=y*y,T=Math.max(0,Math.floor(u-y)),b=Math.min(H-1,Math.ceil(u+y)),k=Math.max(0,Math.floor(h-y)),D=Math.min(H-1,Math.ceil(h+y));let B=0,G=!1,F=0;const E=this.grimeType==="paint"||this.grimeType==="grease";for(let I=k;I<=D;I++){const V=I-h;for(let L=T;L<=b;L++){const U=L-u,A=U*U+V*V;if(A>C)continue;const W=1-Math.sqrt(A)/y,O=W*W*t*d,_=I*H+L,q=this.areaWeight[_],te=this.mud[_],ce=this.rust[_],he=this.foam[_];if(s==="water"){const me=O*30*a*m,K=Math.max(0,te-me),se=he>.12?20*o:c==="pinpoint"?9.5:4.8,Y=O*se*a,$=Math.max(0,ce-Y),Z=Math.max(0,he-O*9*a);ce>.15&&he<=.12&&(G=!0);const J=te-K,ie=ce-$;if(J>0||ie>0||he!==Z){this.mud[_]=K,this.rust[_]=$,this.foam[_]=Z;const oe=_*4;this.maskBytes[oe]=K*255|0,this.maskBytes[oe+1]=$*255|0,this.maskBytes[oe+2]=Z*255|0;const Ce=(J+ie*1.35)*q;this.currentDirtSum=Math.max(0,this.currentDirtSum-Ce),B+=J+ie*1.35,this.dirtyVisual=!0}}else if(s==="foam"||s==="stripper"){const me=s==="stripper"?E?2.6:1.15:E?.85:1.25,K=Math.min(1,he+O*9.8*o),se=O*3.8*o*me,Y=O*2.8*o,$=Math.max(0,ce-se),Z=Math.max(0,te-Y);K>.01&&(this.hasActiveFoam=!0);const J=te-Z,ie=ce-$;if(J>0||ie>0||K!==he){this.mud[_]=Z,this.rust[_]=$,this.foam[_]=K;const oe=_*4;this.maskBytes[oe]=Z*255|0,this.maskBytes[oe+1]=$*255|0,this.maskBytes[oe+2]=K*255|0;const Ce=(J+ie*1.35)*q;this.currentDirtSum=Math.max(0,this.currentDirtSum-Ce),B+=J+ie*1.35,this.dirtyVisual=!0}}else if(s==="turbo"){const me=O*32*a,K=O*19.5*a*(he>.1?1.55:1),se=Math.max(0,te-me),Y=Math.max(0,ce-K),$=Math.max(0,he-O*9.5),Z=te-se,J=ce-Y;if(Z>0||J>0||he!==$){this.mud[_]=se,this.rust[_]=Y,this.foam[_]=$;const ie=_*4;this.maskBytes[ie]=se*255|0,this.maskBytes[ie+1]=Y*255|0,this.maskBytes[ie+2]=$*255|0;const oe=(Z+J*1.35)*q;this.currentDirtSum=Math.max(0,this.currentDirtSum-oe),B+=Z+J*1.35,this.dirtyVisual=!0}}else if(s==="laser"){const me=O*24*a,K=O*38*a,se=Math.max(0,te-me),Y=Math.max(0,ce-K),$=Math.max(0,he-O*16),Z=te-se,J=ce-Y;if(Z>0||J>0||he!==$){this.mud[_]=se,this.rust[_]=Y,this.foam[_]=$;const ie=_*4;this.maskBytes[ie]=se*255|0,this.maskBytes[ie+1]=Y*255|0,this.maskBytes[ie+2]=$*255|0;const oe=(Z+J*1.35)*q;this.currentDirtSum=Math.max(0,this.currentDirtSum-oe),B+=Z+J*1.35,this.dirtyVisual=!0}}else if(s==="polish"&&te<.25&&ce<.25){const me=Math.max(0,te-O*4.5),K=Math.max(0,ce-O*3.5),se=te-me+(ce-K)*1.35;if(se>0){this.mud[_]=me,this.rust[_]=K;const Z=_*4;this.maskBytes[Z]=me*255|0,this.maskBytes[Z+1]=K*255|0,this.currentDirtSum=Math.max(0,this.currentDirtSum-se*q),B+=se,this.dirtyVisual=!0}const Y=this.polish[_],$=Math.min(1,Y+O*7.2);$>Y&&(this.polish[_]=$,this.maskBytes[_*4+3]=$*255|0,this.polishSum+=($-Y)*q,F+=$-Y,this.dirtyVisual=!0)}}}s!=="laser"&&this.applyWetness(e,y/H,s,t);let R=!1;return this.cleaned||(this.cleanProgress=Math.min(1,1-this.currentDirtSum/this.initialDirtSum),this.cleanProgress>=.85&&(this.snapClean(),R=!0)),this.polishProgress=Math.min(1,this.polishSum/Math.max(.001,this.totalAreaWeight*.45)),{dirtRemoved:B,rustHit:G,justCleaned:R,polishedAmt:F}}applyWetness(e,s,t,i){const a=e.x*ge,o=e.y*ge,n=Math.max(1.5,s*ge*1.35),c=Math.max(0,Math.floor(a-n)),u=Math.min(ge-1,Math.ceil(a+n)),h=Math.max(0,Math.floor(o-n)),d=Math.min(ge-1,Math.ceil(o+n)),v=t==="polish"?-i*2.5:i*9;for(let m=h;m<=d;m++)for(let w=c;w<=u;w++){const y=w-a,C=m-o,T=Math.sqrt(y*y+C*C)/n;if(T>1)continue;const b=m*ge+w;this.wet[b]=Math.min(1,Math.max(0,this.wet[b]+v*(1-T*T)))}this.anyWet=!0}updateWetness(e){if(!this.anyWet||(this.wetSyncAccum+=e,this.wetSyncAccum<.05))return;const s=this.wetSyncAccum;this.wetSyncAccum=0;let t=!1;const i=s*js;for(let a=0;a<this.wet.length;a++){const o=this.wet[a];if(o<=0){this.wetBytes[a]=0;continue}const n=Math.max(0,o-i);this.wet[a]=n,this.wetBytes[a]=n*255|0,n>0&&(t=!0)}this.anyWet=t,this.wetTexture.needsUpdate=!0}snapClean(){this.cleaned=!0,this.cleanProgress=1,this.currentDirtSum=0,this.mud.fill(0),this.rust.fill(0),this.foam.fill(0),this.hasActiveFoam=!1,this.cleanSweepTimer=1,this.popScaleTimer=1,this.dirtyVisual=!0,this.syncTexture()}update(e,s,t){if(this.updateWetness(e),this.hasActiveFoam){let i=!1;const a=H*H;for(let o=0;o<a;o++){const n=this.foam[o];if(n>.005){if(this.rust[o]>.01){const u=Math.min(this.rust[o],n*e*.16);this.rust[o]-=u,this.maskBytes[o*4+1]=this.rust[o]*255|0,this.currentDirtSum=Math.max(0,this.currentDirtSum-u*1.35*this.areaWeight[o])}const c=Math.max(0,n-e*.05);this.foam[o]=c,this.maskBytes[o*4+2]=c*255|0,c>.005&&(i=!0),this.dirtyVisual=!0}}this.hasActiveFoam=i,this.cleaned||(this.cleanProgress=Math.min(1,1-this.currentDirtSum/this.initialDirtSum),this.cleanProgress>=.85&&this.snapClean())}if(this.cleanSweepTimer>0&&(this.cleanSweepTimer=Math.max(0,this.cleanSweepTimer-e*1.35)),this.popScaleTimer>0){this.popScaleTimer=Math.max(0,this.popScaleTimer-e*3);const i=1+Math.sin(this.popScaleTimer*Math.PI)*.045;this.mesh.scale.setScalar(i)}else this.mesh.scale.x!==1&&this.mesh.scale.setScalar(1);this.uniforms.uRadarPulse.value=this.cleaned?0:t,this.uniforms.uCleanSweep.value=this.cleanSweepTimer,this.uniforms.uTime.value=s,this.dirtyVisual&&(this.maskTexture.needsUpdate=!0,this.dirtyVisual=!1)}syncTexture(){const e=this.maskBytes,s=H*H;for(let t=0;t<s;t++){const i=t*4;e[i]=Math.min(255,Math.round(this.mud[t]*255)),e[i+1]=Math.min(255,Math.round(this.rust[t]*255)),e[i+2]=Math.min(255,Math.round(this.foam[t]*255)),e[i+3]=Math.min(255,Math.round(this.polish[t]*255))}this.maskTexture.needsUpdate=!0}computeAreaWeights(e){const s=e.getAttribute("position"),t=e.getAttribute("uv");if(!s||!t){this.areaWeight.fill(1),this.totalAreaWeight=this.areaWeight.length;return}const i=e.getIndex(),a=Math.floor(i?i.count/3:s.count/3),o=new S,n=new S,c=new S,u=new S,h=new S;let d=0;for(let v=0;v<a;v++){const m=i?i.getX(v*3):v*3,w=i?i.getX(v*3+1):v*3+1,y=i?i.getX(v*3+2):v*3+2;o.fromBufferAttribute(s,m),n.fromBufferAttribute(s,w),c.fromBufferAttribute(s,y),u.subVectors(n,o),h.subVectors(c,o);const C=u.cross(h),T=C.length()*.5;if(T<1e-7)continue;const b=C.y/(T*2),k=(o.y+n.y+c.y)/3;if(b<-.52||k<.08&&b<-.15)continue;const D=t.getX(m),B=t.getY(m),G=t.getX(w),F=t.getY(w),E=t.getX(y),R=t.getY(y),I=Math.max(0,Math.min(H-1,Math.floor(Math.min(D,G,E)*H))),V=Math.max(0,Math.min(H-1,Math.floor(Math.max(D,G,E)*H))),L=Math.max(0,Math.min(H-1,Math.floor(Math.min(B,F,R)*H))),U=Math.max(0,Math.min(H-1,Math.floor(Math.max(B,F,R)*H))),A=(V-I+1)*(U-L+1),W=T/A;for(let O=L;O<=U;O++){const _=O*H;for(let q=I;q<=V;q++)this.areaWeight[_+q]+=W}d+=T}d<1e-5&&(this.areaWeight.fill(1),d=this.areaWeight.length),this.totalAreaWeight=d}dispose(){this.mesh.geometry.dispose(),this.material.dispose(),this.maskTexture.dispose(),this.wetTexture.dispose()}}class ei{constructor(e,s,t=5391410){l(this,"group",new ae);l(this,"chunks",[]);l(this,"material");l(this,"sharedGeom");const i=new us(.085,0),a=i.attributes.position;for(let y=0;y<a.count;y++){const C=a.getX(y),T=a.getY(y),b=a.getZ(y),k=.78+(Math.sin(C*37.1+T*51.3+b*29.7)*.5+.5)*.44;a.setXYZ(y,C*k,T*k*.72,b*k)}if(i.computeVertexNormals(),this.sharedGeom=i,this.material=new z({color:t,roughness:.94,metalness:.04,flatShading:!0}),s<=0||e.length===0)return;const o=new ht;for(const y of e)y.updateMatrixWorld(!0),o.expandByObject(y);const n=new S,c=new S;o.getCenter(n),o.getSize(c);const u=Math.max(.8,c.length()*.65),h=new Ut,d=new S,v=new S,m=[];let w=0;for(;this.chunks.length<s&&w<s*14;){w++;const y=w*2.39996%(Math.PI*2),C=.14+w*.37%.72,T=o.min.y+c.y*C;d.set(n.x+Math.cos(y)*u*1.4,T,n.z+Math.sin(y)*u*1.4),v.set(n.x-d.x,0,n.z-d.z).normalize(),h.set(d,v);const b=h.intersectObjects(e,!1);if(b.length===0)continue;const k=b[0];if(k.point.y<o.min.y+.08)continue;let D=!1;for(const E of m)if(E.distanceToSquared(k.point)<.055){D=!0;break}if(D)continue;m.push(k.point.clone());const B=k.face?k.face.normal.clone().transformDirection(k.object.matrixWorld).normalize():v.clone().negate(),G=new M(this.sharedGeom,this.material),F=.75+this.chunks.length%4*.18;G.scale.set(F,F*.85,F),G.position.copy(k.point).addScaledVector(B,.015),G.rotation.set(w*.7,y,w*1.1),G.castShadow=!0,G.receiveShadow=!0,this.group.add(G),this.chunks.push({mesh:G,attached:!0,hp:1,maxHp:1,basePos:G.position.clone(),normal:B,vx:0,vy:0,vz:0,rx:0,ry:0,rz:0,age:0,shake:0})}}get attachedCount(){let e=0;for(const s of this.chunks)s.attached&&e++;return e}get totalCount(){return this.chunks.length}applySprayAtWorldPoint(e,s,t,i,a,o){if(s==="polish"||this.chunks.length===0)return[];const n=this.group.worldToLocal(e.clone()),c=t==="wide"?.34:t==="pinpoint"?.24:.28,u=c*c;let h=1.65;s==="laser"?h=5.4:s==="turbo"?h=4.6:s==="stripper"?h=2.6:s==="foam"?h=2:t==="pinpoint"?h=3.8:t==="wide"&&(h=1.25);const d=h*a*(o?1.7:1)*i,v=[];for(const m of this.chunks)if(m.attached&&!(m.basePos.distanceToSquared(n)>u)&&(m.hp-=d,m.shake=.14,m.hp<=0)){m.attached=!1,m.age=0;const w=1.6+Math.random()*1.4;m.vx=m.normal.x*w+(Math.random()-.5)*.9,m.vy=Math.max(.8,m.normal.y*w+1.15),m.vz=m.normal.z*w+(Math.random()-.5)*.9,m.rx=(Math.random()-.5)*14,m.ry=(Math.random()-.5)*14,m.rz=(Math.random()-.5)*14,v.push(m.mesh.getWorldPosition(new S))}return v}shatterAll(){for(const e of this.chunks)e.attached&&(e.attached=!1,e.age=0,e.vx=e.normal.x*2,e.vy=1.8,e.vz=e.normal.z*2,e.rx=8,e.ry=10,e.rz=6)}update(e){for(const s of this.chunks){if(s.attached){if(s.shake>0){s.shake=Math.max(0,s.shake-e);const t=s.shake*.12;s.mesh.position.set(s.basePos.x+(Math.random()-.5)*t,s.basePos.y+(Math.random()-.5)*t,s.basePos.z+(Math.random()-.5)*t);const i=.72+Math.max(0,s.hp/s.maxHp)*.28;s.mesh.scale.setScalar(i)}else s.mesh.position.copy(s.basePos);continue}if(s.mesh.visible){if(s.age+=e,s.age>1.35){s.mesh.visible=!1;continue}if(s.vy-=9.2*e,s.mesh.position.x+=s.vx*e,s.mesh.position.y+=s.vy*e,s.mesh.position.z+=s.vz*e,s.mesh.rotation.x+=s.rx*e,s.mesh.rotation.y+=s.ry*e,s.mesh.rotation.z+=s.rz*e,s.mesh.position.y<.04&&(s.mesh.position.y=.04,s.vy*=-.32,s.vx*=.65,s.vz*=.65,s.rx*=.6,s.ry*=.6,s.rz*=.6),s.age>.75){const t=Math.max(.01,1-(s.age-.75)/.6);s.mesh.scale.setScalar(t*.75)}}}}dispose(){this.sharedGeom.dispose(),this.material.dispose()}}function ti(p){const e=p.length,s=Math.ceil(Math.sqrt(e)),t=Math.ceil(e/s),i=.015,a=p.map(v=>{const m=v.index?v.toNonIndexed():v.clone();return m.getAttribute("normal")||m.computeVertexNormals(),m});let o=0;for(const v of a)o+=v.getAttribute("position").count;const n=new Float32Array(o*3),c=new Float32Array(o*3),u=new Float32Array(o*2);let h=0;for(let v=0;v<e;v++){const m=a[v],w=m.getAttribute("position"),y=m.getAttribute("normal"),C=m.getAttribute("uv"),T=v%s,b=Math.floor(v/s),k=T/s+i/s,D=(1-2*i)/s,B=b/t+i/t,G=(1-2*i)/t,F=w.count;for(let E=0;E<F;E++){const R=(h+E)*3,I=(h+E)*2;n[R]=w.getX(E),n[R+1]=w.getY(E),n[R+2]=w.getZ(E),c[R]=y.getX(E),c[R+1]=y.getY(E),c[R+2]=y.getZ(E);const V=C?(C.getX(E)%1+1)%1:.5,L=C?(C.getY(E)%1+1)%1:.5;u[I]=k+V*D,u[I+1]=B+L*G}h+=F,m.dispose()}const d=new Ee;return d.setAttribute("position",new de(n,3)),d.setAttribute("normal",new de(c,3)),d.setAttribute("uv",new de(u,2)),d.computeBoundingSphere(),d.computeBoundingBox(),d}function r(p,e,s,t){const i=new Xe,a=new S(...e??[0,0,0]),o=new _e().setFromEuler(new Ue(...s??[0,0,0])),n=new S(...t??[1,1,1]);return i.compose(a,o,n),p.applyMatrix4(i),p}function Te(p,e=28){const s=p.map(([t,i])=>new ee(Math.max(.002,t),i));return new We(s,e)}function Le(p,e,s=22,t=10){const i=new Ve(p.map(a=>new S(...a)));return new Re(i,s,e,t,!1)}function et(p,e,s,t=.022){const i=[];for(let a=0;a<p;a++){const o=a*Math.PI*2/p;i.push(r(new X(t,8,6),[Math.cos(o)*e,s,Math.sin(o)*e]))}return i}function si(p,e,s){switch(p){case"copper-oil-can":{const t=[Te([[.01,0],[.58,0],[.62,.08],[.56,.42],[.46,.62],[.24,.78],[.14,.84]],32),r(new P(.59,.024,10,32),[0,.14,0],[Math.PI/2,0,0]),r(new P(.55,.022,10,32),[0,.44,0],[Math.PI/2,0,0])];s("body","Copper Oil Tank",t,"copper","metal",.9,.22,101);const i=new Ve([new S(0,.82,0),new S(.08,1.18,0),new S(.32,1.56,0),new S(.56,1.82,0)]),a=[new Re(i,26,.042,14,!1),r(new f(.16,.19,.14,18),[0,.86,0]),r(new X(.044,10,8),[.56,1.82,0])];s("spout","Long Brass Spout",a,"brass","metal",.92,.18,102);const o=[Le([[-.44,.56,0],[-.84,.64,0],[-.92,.34,0],[-.78,.08,0],[-.56,.12,0]],.045,24,10),r(new g(.28,.05,.07),[-.36,.72,0],[0,0,.35])];return s("handle","Forged Thumb Handle",o,"darkIron","metal",.82,.34,103),{handled:!0}}case"garden-sundial":{const t=[Te([[.01,0],[.68,0],[.65,.14],[.5,.24],[.34,.42],[.3,.96],[.46,1.12],[.62,1.2],[.6,1.28],[.01,1.28]],28),r(new g(1.12,.14,1.12),[0,.07,0])];s("plinth","Carved Stone Plinth",t,"marble","stone",.06,.52,111);const i=[r(new f(.66,.68,.09,36),[0,1.32,0]),r(new P(.64,.032,10,36),[0,1.37,0],[Math.PI/2,0,0])];for(let o=0;o<12;o++){const n=o*Math.PI*2/12;i.push(r(new g(.035,.03,.14),[Math.cos(n)*.5,1.38,Math.sin(n)*.5],[0,-n+Math.PI/2,0]))}s("dial","Bronze Sundial Plate",i,"bronze","metal",.88,.24,112);const a=[r(new g(.05,.62,.58),[0,1.66,-.05],[.42,0,0]),r(new P(.24,.03,10,24),[0,1.66,.08],[0,Math.PI/2,0]),r(new X(.065,14,10),[0,1.98,.14])];return s("gnomon","Brass Gnomon Pointer",a,"brass","metal",.94,.16,113),{handled:!0}}case"ship-telegraph":{const t=[Te([[.01,0],[.54,0],[.52,.1],[.36,.22],[.24,.55],[.21,1.15],[.32,1.32],[.01,1.32]],28),...et(8,.46,.1,.025)];s("column","Fluted Pedestal Column",t,"darkIron","metal",.8,.34,121);const i=[r(new f(.5,.5,.28,36),[0,1.66,0],[Math.PI/2,0,0]),r(new P(.5,.042,12,36),[0,1.66,.14]),r(new P(.5,.042,12,36),[0,1.66,-.14])];s("housing","Brass Telegraph Drum",i,"brass","metal",.92,.18,122);const a=[r(new f(.44,.44,.31,32),[0,1.66,0],[Math.PI/2,0,0])];s("face","Enamel Command Dial",a,"marble","ceramic",.12,.16,123);const o=[];for(const n of[-1,1])o.push(r(new f(.08,.08,.14,16),[n*.54,1.66,0],[0,0,Math.PI/2]),r(new g(.06,.62,.08),[n*.62,1.94,.14],[.46,0,0]),r(new f(.065,.065,.24,14),[n*.66,2.2,.28],[0,0,Math.PI/2]));return s("levers","Twin Throttle Levers",o,"copper","metal",.9,.2,124),{handled:!0}}case"diving-helmet":{const t=[Te([[.01,0],[.78,.06],[.74,.2],[.58,.42],[.48,.56],[.01,.56]],32),r(new P(.5,.048,12,32),[0,.54,0],[Math.PI/2,0,0]),...et(12,.68,.22,.028)];s("corselet","Bolted Brass Corselet",t,"brass","metal",.92,.2,131);const i=[r(new X(.52,32,24),[0,1.04,0]),r(new f(.49,.51,.34,32),[0,.78,0]),r(new f(.075,.085,.24,14),[0,.88,-.52],[Math.PI/2,0,0]),r(new f(.055,.055,.16,12),[.34,.84,-.34],[0,0,-Math.PI/2])];s("dome","Hammered Copper Dome",i,"copper","metal",.9,.22,132);const a=new z({color:1054754,metalness:.4,roughness:.14}),o=[[0,1.04,.49,[0,0,0]],[-.49,1.04,.05,[0,-Math.PI/2,0]],[.49,1.04,.05,[0,Math.PI/2,0]]],n=[];for(const[c,u,h,d]of o){const v=new M(r(new f(.18,.18,.04,24),[c,u,h],[d[0]+Math.PI/2,d[1],d[2]]),a);e.add(v),n.push(r(new P(.2,.036,12,28),[c,u,h],d),r(new g(.38,.026,.04),[c,u,h],d),r(new g(.026,.38,.04),[c,u,h],d))}return n.push(r(new P(.12,.028,10,22),[0,1.62,0])),s("grilles","Bronze Porthole Grilles",n,"brass","metal",.94,.16,133),{handled:!0}}case"brass-sextant":{const t=[r(new g(1.1,.14,.56),[0,.07,0]),r(new f(.06,.08,.42,14),[-.34,.3,0]),r(new f(.06,.08,.42,14),[.34,.3,0])];s("stand","Mahogany Cradle Stand",t,"oakWood","wood",.12,.5,141);const i=[r(new P(.95,.065,14,36,Math.PI*.52),[0,1.46,0],[0,0,Math.PI*1.24]),r(new g(.08,1.02,.06),[-.34,1.02,0],[0,0,-.34]),r(new g(.08,1.02,.06),[.34,1.02,0],[0,0,.34]),r(new g(.68,.06,.05),[0,.96,0]),r(new f(.14,.14,.12,20),[0,1.48,0],[Math.PI/2,0,0])];s("frame","Graduated Brass Arc",i,"brass","metal",.94,.16,142);const a=[r(new g(.09,1.08,.05),[.12,1,.06],[0,0,.16]),r(new f(.085,.065,.72,20),[.42,1.18,.12],[0,0,Math.PI/2-.18]),r(new f(.06,.06,.16,16),[-.24,1.26,.12])];return s("scope","Index Arm & Sight Scope",a,"copper","metal",.92,.18,143),{handled:!0}}case"fanoos-lantern":{const t=[r(new f(.56,.66,.24,8),[0,.12,0]),r(new f(.46,.54,.16,8),[0,.32,0])];s("base","Octagonal Brass Plinth",t,"brass","metal",.92,.18,151);const i=[r(new f(.48,.4,.92,8),[0,.86,0])];s("glass","Faceted Crystal Panes",i,"glass","glass",.16,.08,152,{transparent:!0,opacity:.76});const a=[];for(let n=0;n<8;n++){const c=n*Math.PI*2/8+Math.PI/8;a.push(Le([[Math.cos(c)*.44,.38,Math.sin(c)*.44],[Math.cos(c)*.52,.86,Math.sin(c)*.52],[Math.cos(c)*.54,1.34,Math.sin(c)*.54]],.032,14,8))}a.push(r(new f(.56,.56,.08,8),[0,1.34,0]),r(new P(.49,.024,8,8),[0,.86,0],[Math.PI/2,0,0])),s("pillars","Filigree Corner Frame",a,"bronze","metal",.9,.22,153);const o=[Te([[.54,1.36],[.58,1.48],[.44,1.7],[.24,1.88],[.1,2.02],[.04,2.12],[.01,2.16]],8),r(new P(.14,.03,10,24),[0,2.26,0])];return s("dome","Octagonal Dome & Ring",o,"brass","metal",.94,.16,154),{handled:!0}}case"tripod-telescope":{const t=[];for(let c=0;c<3;c++){const u=c*Math.PI*2/3;t.push(Le([[Math.cos(u)*.62,.04,Math.sin(u)*.62],[Math.cos(u)*.34,.58,Math.sin(u)*.34],[Math.cos(u)*.08,1.06,Math.sin(u)*.08]],.055,16,10))}t.push(r(new f(.14,.18,.24,20),[0,1.12,0])),s("tripod","Mahogany Tripod Legs",t,"oakWood","wood",.14,.48,161);const i=[r(new f(.12,.14,.22,18),[0,1.28,0]),r(new g(.32,.26,.14),[0,1.44,0]),r(new P(.18,.025,10,24),[0,1.46,0],[0,Math.PI/2,0])];s("mount","Equatorial Brass Mount",i,"bronze","metal",.9,.22,162);const a=[r(new f(.19,.13,1.65,32),[0,1.62,0],[Math.PI/2-.34,0,0]),r(new f(.21,.2,.22,32),[0,1.9,.82],[Math.PI/2-.34,0,0]),r(new f(.06,.05,.54,16),[0,1.92,.14],[Math.PI/2-.34,0,0])];s("tube","Refracting Brass Tube",a,"brass","metal",.94,.14,163);const o=new M(r(new xe(.18,24),[0,1.93,.92],[-.34,0,0]),new z({color:993085,metalness:.5,roughness:.1,side:ye}));e.add(o);const n=[r(new f(.08,.07,.34,20),[0,1.32,-.84],[Math.PI/2-.34,0,0]),r(new f(.04,.04,.3,12),[0,1.38,-.68],[0,0,Math.PI/2])];return s("eyepiece","Brass Focus Eyepiece",n,"copper","metal",.92,.18,164),{handled:!0}}case"v8-engine":{const t=[r(new g(.84,.44,1.36),[0,.34,0]),r(new g(.68,.22,1.24),[0,.11,0]),r(new g(.46,.54,1.28),[-.36,.72,0],[0,0,.55]),r(new g(.46,.54,1.28),[.36,.72,0],[0,0,-.55])];s("block","Cast-Iron V8 Block",t,"darkIron","metal",.84,.36,171);const i=[r(new g(.32,.22,1.2),[-.52,.98,0],[0,0,.55]),r(new g(.32,.22,1.2),[.52,.98,0],[0,0,-.55]),r(new f(.08,.08,.14,14),[-.54,1.12,.36],[0,0,.55])];s("valves","Chrome Valve Covers",i,"chrome","metal",.96,.12,172);const a=[r(new g(.56,.2,1.06),[0,1.04,0]),r(new f(.38,.38,.18,32),[0,1.28,0]),r(new f(.06,.06,.08,12),[0,1.4,0])];s("intake","Air Cleaner & Intake",a,"crimsonEnamel","metal",.65,.2,173);const o=[r(new f(.22,.22,.12,24),[0,.42,.74],[Math.PI/2,0,0]),r(new f(.15,.15,.1,20),[0,.8,.74],[Math.PI/2,0,0]),r(new f(.11,.11,.1,18),[.34,.74,.72],[Math.PI/2,0,0])];for(const n of[-1,1])for(const c of[-.42,-.14,.14,.42])o.push(r(new f(.055,.055,.34,12),[n*.68,.64,c],[0,0,n*1.1]));return s("headers","Pulleys & Exhaust Headers",o,"brass","metal",.9,.22,174),{handled:!0}}case"forge-anvil":{const t=[r(new f(.68,.74,.68,24),[0,.34,0]),r(new P(.7,.036,10,28),[0,.18,0],[Math.PI/2,0,0]),r(new P(.68,.036,10,28),[0,.54,0],[Math.PI/2,0,0])];s("stump","Banded Oak Anvil Stump",t,"oakWood","wood",.12,.6,181);const i=[r(new g(.96,.2,.54),[0,.78,0]),r(new g(.68,.36,.38),[0,1.02,0]),r(new g(1.12,.24,.46),[-.08,1.28,0]),r(new we(.2,.72,20),[.8,1.28,0],[0,0,-Math.PI/2]),r(new g(.36,.16,.44),[-.76,1.32,0])];s("anvil","Forged Steel Anvil",i,"darkIron","metal",.88,.28,182);const a=[r(new f(.035,.045,.66,12),[-.14,1.46,.12],[0,.45,Math.PI/2]),r(new g(.14,.14,.28),[.12,1.48,.02],[0,.45,0])];return s("hammer","Cross-Peen Forge Hammer",a,"bronze","metal",.9,.22,183),{handled:!0}}case"espresso-machine":{const t=[r(new f(.66,.72,.2,32),[0,.1,0]),r(new g(.72,.16,.46),[0,.1,.48])];s("tray","Chrome Drip Tray",t,"chrome","metal",.95,.14,191);const i=[r(new f(.46,.48,1.18,32),[0,.78,-.06]),r(new P(.47,.032,10,32),[0,.42,-.06],[Math.PI/2,0,0]),r(new P(.47,.032,10,32),[0,1.18,-.06],[Math.PI/2,0,0])];s("boiler","Copper Pressure Boiler",i,"copper","metal",.92,.18,192);const a=[Te([[.48,1.36],[.44,1.56],[.3,1.72],[.12,1.82],[.16,1.92],[.01,1.98]],28),r(new f(.14,.14,.08,20),[0,1.1,.44],[Math.PI/2,0,0])];s("crown","Brass Boiler Dome",a,"brass","metal",.94,.15,193);const o=[r(new f(.17,.19,.36,22),[0,.72,.5]),r(new f(.04,.05,.46,12),[0,.56,.82],[Math.PI/2,0,0]),r(new f(.032,.032,.68,12),[-.22,1.12,.52],[-.45,0,.25]),r(new f(.032,.032,.68,12),[.22,1.12,.52],[-.45,0,-.25]),r(new X(.068,12,10),[-.3,1.44,.66]),r(new X(.068,12,10),[.3,1.44,.66])];return s("levers","Group Head & Pull Levers",o,"tealEnamel","metal",.72,.2,194),{handled:!0}}case"vintage-typewriter":{const t=[r(new g(1.48,.32,1.24),[0,.18,0]),r(new g(1.42,.48,.62),[0,.54,-.28]),r(new g(.24,.34,.6),[-.62,.44,.28]),r(new g(.24,.34,.6),[.62,.44,.28])];s("body","Enameled Cast Chassis",t,"tealEnamel","metal",.68,.22,201);const i=[];for(let o=0;o<4;o++){const n=o===3?6:9;for(let c=0;c<n;c++){const u=(c-(n-1)/2)*.115,h=.26+(3-o)*.085,d=.12+o*.155;i.push(r(new f(.044,.044,.05,14),[u,h,d]))}}i.push(r(new g(.68,.05,.09),[0,.16,.68])),s("keys","Brass Mechanical Keys",i,"brass","metal",.92,.18,202);const a=[r(new f(.14,.14,1.66,24),[0,.9,-.34],[0,0,Math.PI/2]),r(new f(.11,.11,.14,18),[-.9,.9,-.34],[0,0,Math.PI/2]),r(new f(.11,.11,.14,18),[.9,.9,-.34],[0,0,Math.PI/2]),r(new g(.06,.34,.06),[-.74,1.12,-.18],[.55,0,0])];return s("carriage","Platen Roller & Lever",a,"chrome","metal",.92,.16,203),{handled:!0}}case"fire-extinguisher":{const t=[Te([[.01,0],[.44,0],[.46,.08],[.45,1.38],[.36,1.56],[.18,1.66],[.01,1.66]],32),r(new P(.455,.024,10,32),[0,.14,0],[Math.PI/2,0,0]),r(new P(.455,.024,10,32),[0,1.36,0],[Math.PI/2,0,0]),...et(12,.455,1.28,.02)];s("tank","Riveted Copper Tank",t,"copper","metal",.92,.18,211);const i=[r(new f(.16,.2,.18,20),[0,1.74,0]),r(new P(.18,.036,12,24),[0,1.96,0]),r(new g(.32,.22,.05),[0,.82,.45])];s("valve","Brass Valve & Plaque",i,"brass","metal",.94,.15,212);const a=[Le([[.34,1.52,0],[.64,1.44,.16],[.68,.82,.24],[.58,.34,.18]],.048,24,12),r(new we(.068,.22,16),[.56,.22,.16],[Math.PI,0,0])];return s("hose","Discharge Hose & Nozzle",a,"rubber","rubber",.08,.72,213),{handled:!0}}case"vault-door":{const t=[r(new g(1.68,.22,.46),[0,.11,0]),r(new g(1.68,.22,.46),[0,1.76,0]),r(new g(.24,1.86,.46),[-.72,.94,0]),r(new g(.24,1.86,.46),[.72,.94,0])];s("frame","Steel Vault Frame",t,"darkIron","metal",.86,.32,221);const i=new M(r(new g(1.22,1.46,.12),[0,.94,-.18]),new z({color:14261030,metalness:.92,roughness:.18}));e.add(i);const a=new ae;a.position.set(-.6,.94,.12),e.add(a);const o=(u,h,d,v,m,w,y,C)=>{const T=d.map(k=>k.translate(.6,0,0));s(u,h,T,v,m,w,y,C);const b=e.children[e.children.length-1];e.remove(b),a.add(b)},n=[r(new g(1.22,1.46,.22),[0,0,0]),r(new f(.56,.56,.1,32),[0,0,.12],[Math.PI/2,0,0]),r(new f(.08,.08,.34,14),[-.62,.44,.1]),r(new f(.08,.08,.34,14),[-.62,-.44,.1])];o("door","Armored Vault Door",n,"chrome","metal",.92,.2,222);const c=[r(new P(.32,.04,12,32),[0,0,.26]),r(new f(.09,.09,.18,18),[0,0,.2],[Math.PI/2,0,0])];for(let u=0;u<6;u++){const h=u*Math.PI*2/6;c.push(r(new f(.025,.025,.62,10),[Math.cos(h)*.16,Math.sin(h)*.16,.26],[0,0,h+Math.PI/2]))}return o("wheel","Brass Locking Wheel",c,"brass","metal",.95,.14,223),{handled:!0,animatedPivot:a}}case"ship-propeller":{const t=[r(new g(1.16,.16,.72),[0,.08,0]),r(new g(.28,.52,.46),[0,.38,0])];s("stand","Timber Shipyard Cradle",t,"oakWood","wood",.12,.56,231);const i=new ae;i.position.set(0,1.06,0),e.add(i);const a=(c,u,h,d,v,m,w)=>{s(c,u,h,d,"metal",v,m,w);const y=e.children[e.children.length-1];e.remove(y),i.add(y)},o=[r(new f(.22,.28,.62,24),[0,0,0],[Math.PI/2,0,0]),r(new we(.22,.32,24),[0,0,.46],[Math.PI/2,0,0])];a("hub","Cast Bronze Hub Boss",o,"bronze",.92,.18,232);const n=c=>[r(new X(.36,18,12),[Math.cos(c)*.54,Math.sin(c)*.54,0],[.32*Math.cos(c),.32*Math.sin(c),c],[1.35,.62,.14])];return a("bladesA","Primary Marine Blades",[...n(0),...n(Math.PI)],"brass",.94,.16,233),a("bladesB","Cross Marine Blades",[...n(Math.PI/2),...n(-Math.PI/2)],"brass",.94,.16,234),{handled:!0,animatedPivot:i}}case"iron-streetlamp":{const t=[Te([[.01,0],[.54,0],[.5,.14],[.36,.32],[.24,.52],[.14,1.24],[.26,1.34],[.01,1.34]],16),r(new g(.74,.06,.06),[0,1.22,0])];s("post","Fluted Iron Lamp Post",t,"darkIron","metal",.82,.34,241);const i=[r(new f(.42,.28,.68,6),[0,1.68,0])];s("glass","Hexagonal Lantern Glass",i,"glass","glass",.18,.08,242,{transparent:!0,opacity:.78});const a=[r(new we(.5,.38,6),[0,2.2,0]),r(new X(.08,12,10),[0,2.44,0])];for(let o=0;o<6;o++){const n=o*Math.PI*2/6;a.push(Le([[Math.cos(n)*.29,1.34,Math.sin(n)*.29],[Math.cos(n)*.44,2.02,Math.sin(n)*.44]],.026,8,8))}return s("hood","Brass Crown & Finial",a,"brass","metal",.92,.18,243),{handled:!0}}case"grandfather-clock":{const t=[r(new g(.96,.48,.56),[0,.24,0]),r(new g(.76,1.12,.46),[0,1.04,-.02]),r(new g(.92,.64,.54),[0,1.92,0]),r(new f(.42,.46,.52,24,1,!1,0,Math.PI),[0,2.24,0],[Math.PI/2,0,Math.PI/2])];s("cabinet","Carved Mahogany Cabinet",t,"oakWood","wood",.14,.46,251);const i=[r(new f(.32,.32,.06,32),[0,1.94,.28],[Math.PI/2,0,0]),r(new P(.33,.032,10,32),[0,1.94,.3]),r(new g(.03,.22,.02),[.06,2,.33],[0,0,-.55]),r(new g(.03,.16,.02),[-.05,1.96,.33],[0,0,.95])];s("dial","Engraved Brass Dial",i,"brass","metal",.94,.15,252);const a=[r(new f(.045,.045,.62,12),[-.42,1.92,.26]),r(new f(.045,.045,.62,12),[.42,1.92,.26]),r(new X(.075,12,10),[0,2.54,0]),r(new X(.06,12,10),[-.42,2.3,0]),r(new X(.06,12,10),[.42,2.3,0])];s("trim","Brass Pillars & Finials",a,"copper","metal",.92,.18,253);const o=new ae;o.position.set(0,1.54,.25);const n=new z({color:16173396,metalness:.94,roughness:.16}),c=new M(new f(.016,.016,.72,10),n);c.position.y=-.36;const u=new M(new f(.14,.14,.04,24),n);return u.rotation.x=Math.PI/2,u.position.y=-.74,o.add(c,u),e.add(o),{handled:!0,animatedPivot:o}}case"tractor-grille":{const t=[r(new g(1.56,.22,.42),[0,.2,.24]),r(new g(1.36,.18,.26),[0,.2,-.22]),r(new f(.09,.09,.46,14),[-.52,.2,.36],[Math.PI/2,0,0]),r(new f(.09,.09,.46,14),[.52,.2,.36],[Math.PI/2,0,0])];s("bumper","Cast-Iron Front Bumper",t,"darkIron","metal",.84,.34,261);const i=[r(new g(.94,1.38,.82),[0,1,-.06]),r(new f(.47,.47,.82,24,1,!1,0,Math.PI),[0,1.69,-.06],[Math.PI/2,0,Math.PI/2]),r(new f(.09,.11,.24,16),[0,2.18,.14])];s("hood","Crimson Tractor Nose Cowl",i,"crimsonEnamel","metal",.62,.22,262);const a=[r(new g(.76,1.18,.08),[0,1.02,.36])];for(let n=0;n<9;n++)a.push(r(new g(.72,.045,.12),[0,.54+n*.12,.38]));a.push(r(new f(.14,.14,.08,6),[0,1.72,.38],[Math.PI/2,0,0])),s("grille","Slatted Brass Radiator Grille",a,"brass","metal",.94,.16,263);const o=[];for(const n of[-1,1])o.push(r(new f(.035,.035,.34,10),[n*.62,1.24,.1],[0,0,Math.PI/2]),r(new f(.19,.14,.26,22),[n*.78,1.24,.18],[Math.PI/2,0,0]),r(new P(.19,.025,10,24),[n*.78,1.24,.31]));return s("headlamps","Twin Chrome Headlamps",o,"chrome","metal",.96,.12,264),{handled:!0}}default:return{handled:!1}}}function ne(p,e=32){const s=p.map(([t,i])=>new ee(Math.max(.002,t),i));return new We(s,e)}function De(p,e,s=26,t=12){const i=new Ve(p.map(a=>new S(...a)));return new Re(i,s,e,t,!1)}function Ct(p,e,s,t=.024){const i=[];for(let a=0;a<p;a++){const o=a*Math.PI*2/p;i.push(r(new X(t,8,6),[Math.cos(o)*e,s,Math.sin(o)*e]))}return i}function kt(p){const e=new ae,s=[],t=(d,v,m,w,y,C,T,b,k)=>{const D=m.length===1?m[0]:ti(m),B=new Js({id:`${p.id}-${d}`,name:v,geometry:D,materialStyle:w,surfaceType:y,metalness:C,roughness:T,mudIntensity:Math.min(1,p.mudIntensity*(k?.mudScale??1)),rustIntensity:Math.min(1,p.rustIntensity*(k?.rustScale??1)),rustType:p.rustType,opacity:k?.opacity,transparent:k?.transparent,bumpScale:k?.bumpScale,seedOffset:b});e.add(B.mesh),s.push(B)};let i;const a=si(p.id,e,t);if(a.handled)i=a.animatedPivot;else switch(p.id){case"brass-lantern":{const d=Be("brass"),v=new M(ne([[.01,.42],[.24,.42],[.22,.56],[.14,.66],[.12,.78],[.04,.8],[.035,.9],[.005,.91]],20),new z({map:d.map,metalness:.92,roughness:.22}));e.add(v);const m=[ne([[.01,0],[.64,0],[.67,.05],[.65,.11],[.57,.15],[.56,.2],[.54,.36],[.58,.4],[.48,.45],[.01,.45]],32),r(new P(.565,.024,10,32),[0,.16,0],[Math.PI/2,0,0]),r(new P(.555,.022,10,32),[0,.39,0],[Math.PI/2,0,0]),r(new f(.065,.075,.14,14),[.54,.3,.18],[0,0,-.55]),...Ct(10,.56,.28,.022)];t("base","Riveted Brass Base",m,"brass","metal",.9,.22,1,{rustScale:.35});const w=ne([[.34,.44],[.4,.54],[.45,.72],[.46,.9],[.43,1.1],[.37,1.24],[.32,1.3]],36);t("globe","Glass Chimney",[w],"glass","glass",.18,.09,2,{transparent:!0,opacity:.78,mudScale:.96,bumpScale:.008});const y=[];for(let T=0;T<6;T++){const b=T*Math.PI*2/6+Math.PI/6,k=.52,D=.49;y.push(De([[Math.cos(b)*D,.41,Math.sin(b)*D],[Math.cos(b)*k,.66,Math.sin(b)*k],[Math.cos(b)*k,1.06,Math.sin(b)*k],[Math.cos(b)*D,1.32,Math.sin(b)*D]],.028,16,8)),y.push(r(new f(.044,.044,.06,10),[Math.cos(b)*D,.44,Math.sin(b)*D]),r(new f(.044,.044,.06,10),[Math.cos(b)*D,1.28,Math.sin(b)*D]))}y.push(r(new P(.515,.024,10,36),[0,.68,0],[Math.PI/2,0,0]),r(new P(.515,.024,10,36),[0,1.04,0],[Math.PI/2,0,0])),t("cage","Forged Guard Cage",y,"bronze","metal",.88,.25,3);const C=[ne([[.52,1.28],[.61,1.32],[.6,1.37],[.49,1.46],[.36,1.56],[.27,1.6],[.28,1.72],[.32,1.75],[.24,1.82],[.14,1.88],[.01,1.9]],32),r(new P(.59,.022,10,36),[0,1.34,0],[Math.PI/2,0,0]),...Ct(10,.44,1.49,.02),r(new f(.055,.055,.1,12),[-.15,1.84,0],[0,0,Math.PI/2]),r(new f(.055,.055,.1,12),[.15,1.84,0],[0,0,Math.PI/2]),r(new P(.18,.034,12,28),[0,2.02,0],[0,0,0])];t("cap","Chimney Crown & Ring",C,"brass","metal",.9,.2,4);break}case"vintage-kettle":{const d=[r(new P(.58,.055,12,32),[0,.15,0],[Math.PI/2,0,0]),r(new P(.32,.032,10,24),[0,.15,0],[Math.PI/2,0,0])];for(let A=0;A<4;A++){const W=A*Math.PI/2+Math.PI/4;d.push(r(new f(.055,.08,.2,12),[Math.cos(W)*.56,.1,Math.sin(W)*.56]),r(new g(.55,.04,.05),[Math.cos(W)*.28,.15,Math.sin(W)*.28],[0,-W,0]))}t("stand","Forged Iron Trivet",d,"darkIron","metal",.78,.38,11);const v=[ne([[.01,.19],[.62,.19],[.75,.34],[.77,.48],[.73,.66],[.57,.96],[.37,1.13],[.42,1.19],[.34,1.2]],36),r(new P(.74,.022,10,36),[0,.48,0],[Math.PI/2,0,0])];t("body","Crimson Enamel Body",v,"crimsonEnamel","ceramic",.24,.16,12);const m=new Ve([new S(.54,.45,0),new S(.88,.58,0),new S(1.04,.94,0),new S(1.15,1.2,0)]),w=m.getPoint(.14),y=m.getTangent(.14).normalize(),C=new Ue().setFromQuaternion(new _e().setFromUnitVectors(new S(0,0,1),y)),T=m.getPoint(1),b=m.getTangent(1).normalize(),k=new Ue().setFromQuaternion(new _e().setFromUnitVectors(new S(0,0,1),b)),D=m.getPoint(.32),B=m.getTangent(.32).normalize(),G=new Ue().setFromQuaternion(new _e().setFromUnitVectors(new S(0,0,1),B)),F=new z({color:3809299,metalness:.72,roughness:.48,side:Ye}),E=new M(new Re(m,24,.076,16,!1),F);e.add(E);const R=new M(r(new xe(.082,16),[D.x,D.y,D.z],[G.x,G.y,G.z]),new z({color:1707528,metalness:.35,roughness:.85,side:ye}));e.add(R);const I=[new Re(m,28,.092,18,!1),r(new P(.102,.024,10,22),[w.x,w.y,w.z],[C.x,C.y,C.z]),r(new P(.084,.018,12,24),[T.x,T.y,T.z],[k.x,k.y,k.z])];t("spout","Copper Gooseneck Spout",I,"copper","metal",.9,.2,13);const V=ne([[.39,1.18],[.35,1.28],[.2,1.34],[.06,1.38],[.12,1.46],[.1,1.54],[.01,1.56]],28);t("lid","Brass Lid & Finial",[V],"brass","metal",.9,.18,14);const L=De([[-.44,.98,0],[-.6,1.48,0],[-.25,1.74,0],[.25,1.74,0],[.6,1.48,0],[.44,.98,0]],.042,30,12),U=r(ne([[.06,-.28],[.09,-.2],[.095,0],[.09,.2],[.06,.28]],18),[0,1.74,0],[0,0,Math.PI/2]);t("handle","Oak & Brass Handle",[L,U],"oakWood","wood",.14,.52,15);break}case"terracotta-amphora":{const d=[ne([[.01,0],[.58,0],[.56,.1],[.46,.16],[.36,.28],[.34,.38],[.44,.44]],28),r(new P(.46,.032,10,28),[0,.15,0],[Math.PI/2,0,0])];t("pedestal","Carved Marble Foot",d,"marble","stone",.08,.36,21);const v=ne([[.36,.42],[.56,.64],[.7,.96],[.68,1.18],[.54,1.4],[.32,1.58],[.28,1.76]],36);t("vase","Cobalt Glazed Body",[v],"cobaltCeramic","ceramic",.14,.15,22);const m=De([[-.56,1.24,0],[-.88,1.44,0],[-.8,1.78,0],[-.32,1.79,0]],.068,26,14),w=De([[.56,1.24,0],[.88,1.44,0],[.8,1.78,0],[.32,1.79,0]],.068,26,14);t("handles","Twin Scroll Handles",[m,w,r(new X(.095,12,10),[-.56,1.24,0]),r(new X(.095,12,10),[.56,1.24,0])],"brass","metal",.88,.22,23);const y=new M(ne([[.27,1.86],[.24,1.56],[.01,1.48]],24),new z({color:1448998,metalness:.12,roughness:.72,side:ye}));e.add(y);const C=[ne([[.28,1.74],[.48,1.88],[.5,1.98],[.36,2],[.26,1.84]],32),r(new P(.49,.026,10,32),[0,1.94,0],[Math.PI/2,0,0])];t("rim","Flared Brass Rim",C,"brass","metal",.9,.2,24);break}case"bronze-cannon":{const d=[r(new g(.18,.56,1.5),[-.42,.44,.05]),r(new g(.18,.56,1.5),[.42,.44,.05]),r(new g(.18,.16,.55),[-.42,.78,.34]),r(new g(.18,.16,.55),[.42,.78,.34]),r(new g(.96,.18,1.4),[0,.26,.05]),r(new g(.76,.3,.36),[0,.45,-.35])];t("carriage","Oak Gun Carriage",d,"oakWood","wood",.1,.62,31);const v=[r(new f(.085,.085,1.3,14),[0,.22,.48],[0,0,Math.PI/2]),r(new f(.085,.085,1.3,14),[0,.22,-.44],[0,0,Math.PI/2])],m=[[-.58,.22,.48],[.58,.22,.48],[-.58,.22,-.44],[.58,.22,-.44]];for(const[b,k,D]of m)v.push(r(new f(.23,.23,.14,22),[b,k,D],[0,0,Math.PI/2]),r(new f(.09,.09,.19,12),[b,k,D],[0,0,Math.PI/2]));t("wheels","Iron Truck Wheels",v,"darkIron","metal",.82,.34,32);const w=ne([[.01,-.96],[.14,-.92],[.18,-.82],[.11,-.73],[.33,-.68],[.35,-.58],[.3,-.2],[.24,.46],[.21,.88],[.27,.96],[.27,1.08],[.14,1.08],[.13,.84]],32),y=r(w,[0,.94,.06],[Math.PI/2-.14,0,0]);t("barrel","Cast Bronze Barrel",[y],"bronze","metal",.9,.22,33);const C=new M(r(ne([[.136,1.07],[.128,.56],[.01,.52]],24),[0,.94,.06],[Math.PI/2-.14,0,0]),new z({color:1446673,metalness:.45,roughness:.85,side:ye}));e.add(C);const T=[r(new P(.325,.038,12,28),[0,.87,-.42],[-.14,0,0]),r(new P(.285,.036,12,28),[0,.94,.05],[-.14,0,0]),r(new P(.235,.034,12,28),[0,1.02,.62],[-.14,0,0]),r(new f(.09,.09,1.06,14),[0,.9,.02],[0,0,Math.PI/2]),r(new P(.08,.024,8,16),[-.13,1.18,.06],[0,Math.PI/2,0]),r(new P(.08,.024,8,16),[.13,1.18,.06],[0,Math.PI/2,0])];t("bands","Brass Sighting Bands",T,"brass","metal",.92,.16,34);break}case"classic-wheel":{const d=r(new P(.84,.26,24,42),[0,1.12,0]);t("tire","Treaded Rally Tire",[d],"rubber","rubber",.06,.78,41,{bumpScale:.035});const v=[r(new P(.6,.092,18,40),[0,1.12,0]),r(new f(.58,.58,.36,36,1,!0),[0,1.12,0],[Math.PI/2,0,0])];for(let T=0;T<16;T++){const b=T*Math.PI*2/16;v.push(r(new X(.022,8,6),[Math.cos(b)*.56,1.12+Math.sin(b)*.56,.09]))}t("rim","Chrome Rim Barrel",v,"chrome","metal",.96,.12,42);const m=new M(r(new f(.568,.568,.35,32,1,!0),[0,1.12,0],[Math.PI/2,0,0]),new z({color:2501170,metalness:.72,roughness:.44,side:Ye}));e.add(m);const w=[];for(let T=0;T<8;T++){const b=T*Math.PI*2/8;w.push(r(new g(.11,.52,.14),[Math.cos(b)*.34,1.12+Math.sin(b)*.34,.05],[0,0,b-Math.PI/2]))}t("spokes","Alloy Rally Spokes",w,"tealEnamel","metal",.8,.2,43);const y=[r(new f(.22,.26,.24,24),[0,1.12,.08],[Math.PI/2,0,0]),r(new g(.32,.06,.07),[0,1.12,.21])];for(let T=0;T<5;T++){const b=T*Math.PI*2/5;y.push(r(new f(.038,.038,.12,6),[Math.cos(b)*.14,1.12+Math.sin(b)*.14,.18],[Math.PI/2,0,0]))}t("hubcap","Brass Center Hub",y,"brass","metal",.94,.14,44);const C=[r(new g(1.18,.12,.68),[0,.06,0]),r(new g(.16,.34,.52),[-.46,.24,0],[0,0,-.35]),r(new g(.16,.34,.52),[.46,.24,0],[0,0,.35])];t("cradle","Steel Display Cradle",C,"darkIron","metal",.76,.34,45);break}case"iron-anchor":{const d=De([[-.92,.72,0],[-.64,.26,0],[0,.12,0],[.64,.26,0],[.92,.72,0]],.105,32,14),v=r(new we(.23,.44,4),[-.94,.8,0],[0,Math.PI/4,.42]),m=r(new we(.23,.44,4),[.94,.8,0],[0,Math.PI/4,-.42]);t("flukes","Forged Fluke Arms",[d,v,m],"darkIron","metal",.84,.3,51);const w=[r(new f(.1,.16,1.72,18),[0,.96,0]),r(new X(.18,18,14),[0,.16,0]),r(new P(.145,.028,10,22),[0,.95,0],[Math.PI/2,0,0])];t("shank","Central Iron Shank",w,"bronze","metal",.88,.26,52);const y=[r(new g(1.58,.22,.24),[0,1.58,0]),r(new g(.09,.26,.28),[-.54,1.58,0]),r(new g(.09,.26,.28),[.54,1.58,0]),r(new g(.09,.26,.28),[-.22,1.58,0]),r(new g(.09,.26,.28),[.22,1.58,0])];t("stock","Oak Cross-Stock",y,"oakWood","wood",.12,.56,53);const C=[r(new P(.24,.056,14,30),[0,1.98,0]),r(new f(.135,.135,.2,16),[0,1.76,0])];t("shackle","Brass Mooring Ring",C,"brass","metal",.92,.16,54);break}case"brass-astrolabe":{const d=[ne([[.01,0],[.66,0],[.64,.1],[.5,.16],[.45,.24],[.24,.3],[.22,.44],[.32,.5]],32),r(new P(.5,.025,10,32),[0,.16,0],[Math.PI/2,0,0])];t("pedestal","Marble Pedestal",d,"marble","stone",.08,.28,61);const v=[r(new P(.76,.075,18,44),[0,1.24,0]),r(new P(.64,.036,12,40),[0,1.24,0])];t("meridian","Meridian Brass Ring",v,"brass","metal",.94,.15,62);const m=[r(new P(.56,.042,14,40),[0,1.24,0],[.42,.55,0]),r(new P(.46,.035,12,36),[0,1.24,0],[-.52,-.4,.3]),r(new P(.32,.028,12,32),[0,1.24,0],[Math.PI/2,0,0])];t("ecliptic","Celestial Armillary Rings",m,"copper","metal",.92,.17,63);const w=[r(new g(1.42,.08,.06),[0,1.24,0],[0,0,.52]),r(new X(.145,22,18),[0,1.24,0]),r(new f(.035,.035,1.48,12),[0,1.24,0],[0,0,-.45])];t("alidade","Engraved Alidade & Core",w,"chrome","metal",.95,.13,64);const y=[r(new we(.22,.26,8),[0,2.08,0]),r(new P(.14,.034,12,28),[0,2.26,0])];t("crown","Throne & Finial Ring",y,"brass","metal",.94,.16,65);break}case"steam-locomotive":default:{const d=[r(new g(.86,.22,2.15),[0,.34,0]),r(new we(.42,.46,4),[0,.24,1.22],[Math.PI/2,Math.PI/4,0]),r(new g(.94,.12,.16),[0,.34,-1.1]),r(new f(.08,.08,.14,12),[-.32,.34,1.12],[Math.PI/2,0,0]),r(new f(.08,.08,.14,12),[.32,.34,1.12],[Math.PI/2,0,0])];t("chassis","Iron Frame & Cowcatcher",d,"darkIron","metal",.82,.32,71);const v=[],m=[-.68,0,.68];for(const b of m)for(const k of[-1,1])v.push(r(new f(.28,.28,.12,24),[k*.46,.28,b],[0,0,Math.PI/2]),r(new P(.24,.032,8,24),[k*.51,.28,b],[0,Math.PI/2,0]));v.push(r(new g(.06,.08,1.58),[-.55,.28,0]),r(new g(.06,.08,1.58),[.55,.28,0])),t("wheels","Spoked Drive Wheels",v,"crimsonEnamel","metal",.65,.22,72);const w=[r(new f(.38,.38,1.38,32),[0,.82,.3],[Math.PI/2,0,0]),r(new X(.36,24,16),[0,.82,.98]),r(new P(.39,.024,10,32),[0,.82,-.1]),r(new P(.39,.024,10,32),[0,.82,.45]),r(new f(.11,.13,.16,16),[0,1.08,1.05],[Math.PI/2,0,0])];t("boiler","Riveted Brass Boiler",w,"brass","metal",.92,.17,73);const y=[r(ne([[.12,0],[.1,.28],[.21,.48],[.19,.55],[.1,.52]],24),[0,1.14,.72]),r(new f(.16,.19,.25,22),[0,1.24,.16]),r(new X(.165,18,14),[0,1.36,.16])];t("stack","Smokestack & Steam Dome",y,"copper","metal",.9,.2,74);const C=new M(r(ne([[.104,.52],[.088,.16],[.01,.14]],20),[0,1.14,.72]),new z({color:1446673,metalness:.22,roughness:.92,side:ye}));e.add(C);const T=[r(new g(.86,.78,.68),[0,.86,-.68]),r(new g(1,.1,.84),[0,1.3,-.68])];t("cab","Teal Engineer Cab",T,"tealEnamel","metal",.6,.22,75);break}}const o=new ht().setFromObject(e),n=new S,c=new S;o.getSize(n),o.getCenter(c),Math.abs(o.min.y)>.001&&(e.position.y-=o.min.y,c.y-=o.min.y);const u=Math.max(.85,Math.max(n.x,n.y,n.z)*.58),h=new ei(s.map(d=>d.mesh),p.crustCount??0,p.crustColor??5391410);return e.add(h.group),{group:e,parts:s,crusts:h,animatedPivot:i,radius:u,centerY:c.y}}const tt=44,ii=`
  varying vec2 vUv;
  varying vec3 vNormalV;
  varying vec3 vViewDir;
  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vNormalV = normalize(normalMatrix * normal);
    vViewDir = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`,ai=`
  uniform float uTime;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uOpacity;
  uniform float uSpiral;
  uniform float uBreakup;
  varying vec2 vUv;
  varying vec3 vNormalV;
  varying vec3 vViewDir;

  float hash(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
  }

  void main() {
    // vUv.y: 0 = nozzle, 1 = impact.  Streaks rush toward the target.
    float around = vUv.x * 12.0 + vUv.y * uSpiral * 9.0;
    float flow1 = noise(vec2(around, vUv.y * 6.0 - uTime * 17.0));
    float flow2 = noise(vec2(around * 2.3 + 3.7, vUv.y * 13.0 - uTime * 27.0));
    float flow3 = noise(vec2(around * 4.7 + 9.1, vUv.y * 22.0 - uTime * 39.0));
    float streaks = smoothstep(0.3, 0.9, flow1 * 0.5 + flow2 * 0.35 + flow3 * 0.25);

    // The jet tears apart into droplets further from the nozzle
    float tear = noise(vec2(around * 3.0, vUv.y * 30.0 - uTime * 32.0));
    float breakMask = mix(1.0, smoothstep(0.35, 0.65, tear), smoothstep(0.25, 1.0, vUv.y) * uBreakup);

    vec3 n = normalize(vNormalV);
    float facing = abs(dot(n, normalize(vViewDir)));
    float fresnel = pow(max(0.0, facing), 0.7);
    float rim = pow(max(0.0, 1.0 - facing), 3.0);
    // Fake sun glint running down the stream
    vec3 l = normalize(vec3(0.4, 0.8, 0.45));
    float glint = pow(max(0.0, dot(reflect(-normalize(vViewDir), n), l)), 24.0);

    float tipFade = smoothstep(0.0, 0.05, vUv.y) * smoothstep(1.0, 0.78, vUv.y);
    vec3 col = mix(uColorA, uColorB, streaks) + glint * 1.1 + rim * 0.2;
    float alpha = (0.28 + streaks * 0.62) * fresnel * tipFade * breakMask * uOpacity + glint * 0.32 * tipFade;
    if (alpha < 0.01) discard;
    gl_FragColor = vec4(col, min(alpha, 0.92));
  }
`,oi=`
  uniform float uTime;
  uniform vec3 uColor;
  uniform float uOpacity;
  varying vec2 vUv;

  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    if (r > 1.0) discard;
    float ang = atan(p.y, p.x);

    // Smooth silky mist ring + delicate fluid ripple waves (zero noisy spokes!)
    float wave = 0.72 + 0.28 * sin(ang * 6.0 + uTime * 11.0) * cos(ang * 4.0 - uTime * 8.0);
    float mistRing = exp(-pow((r - 0.52) * 3.6, 2.0)) * wave * 0.42;

    float ripples = 0.0;
    for (int k = 0; k < 2; k++) {
      float ph = fract(uTime * 2.0 + float(k) * 0.5);
      float rr = 0.20 + ph * 0.74;
      ripples += exp(-pow((r - rr) * 18.0, 2.0)) * (1.0 - ph) * 0.36;
    }

    float edge = smoothstep(1.0, 0.55, r);
    float alpha = (mistRing + ripples) * edge * uOpacity;
    if (alpha < 0.008) discard;
    gl_FragColor = vec4(uColor, min(alpha, 0.58));
  }
`,ni=`
  uniform float uTime;
  uniform vec3 uColor;
  uniform float uOpacity;
  varying vec2 vUv;

  void main() {
    // Smooth flowing radial water mist veil (zero choppy flickering hash blades!)
    float ang = vUv.x * 6.2831853;
    float flow = 0.65 + 0.35 * sin(ang * 8.0 + uTime * 9.0) * sin(vUv.y * 12.0 - uTime * 24.0);
    float veil = smoothstep(0.0, 0.18, vUv.y) * smoothstep(1.0, 0.22, vUv.y);
    float alpha = veil * flow * uOpacity * 0.36;
    if (alpha < 0.008) discard;
    gl_FragColor = vec4(uColor, alpha);
  }
`,ri=`
  attribute float aSeed;
  uniform vec3 uTip;
  uniform vec3 uImpact;
  uniform vec3 uSide;
  uniform vec3 uUp;
  uniform float uTime;
  uniform float uSpread;
  uniform float uScale;
  varying float vFade;
  void main() {
    float speed = 3.2 + fract(aSeed * 13.37) * 1.8;
    float t = fract(aSeed * 7.13 + uTime * speed);
    float ang = aSeed * 61.7;
    vec2 off = vec2(cos(ang), sin(ang)) * (0.15 + fract(aSeed * 3.1) * 0.65) * uSpread * t;
    vec3 p = mix(uTip, uImpact, t) + uSide * off.x + uUp * off.y;
    vFade = smoothstep(0.0, 0.14, t) * smoothstep(1.0, 0.78, t);
    vec4 mv = viewMatrix * vec4(p, 1.0);
    gl_PointSize = (0.009 + fract(aSeed * 5.3) * 0.011) * uScale / max(0.3, -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`,li=`
  uniform vec3 uColor;
  uniform float uOpacity;
  varying float vFade;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c) * 2.0;
    if (d > 1.0) discard;
    float a = smoothstep(1.0, 0.25, d) * vFade * uOpacity * 0.55;
    gl_FragColor = vec4(uColor, a);
  }
`,ci={water:{a:"#38b6f0",b:"#f2fbff",mistA:"#9ad9fb",mistB:"#ffffff",impact:"#e6f8ff",spiral:.08,mistSpiral:.05,width:1.1,breakup:.55},foam:{a:"#cbe9fb",b:"#ffffff",mistA:"#eef8ff",mistB:"#ffffff",impact:"#ffffff",spiral:.15,mistSpiral:.15,width:1.45,breakup:.9},stripper:{a:"#10b981",b:"#d1fae5",mistA:"#6ee7b7",mistB:"#ecfdf5",impact:"#a7f3d0",spiral:.25,mistSpiral:.22,width:1.38,breakup:.82},turbo:{a:"#f59e0b",b:"#fff7cc",mistA:"#7dd3fc",mistB:"#ffffff",impact:"#fff2a8",spiral:1.65,mistSpiral:1.25,width:.92,breakup:.3},laser:{a:"#f97316",b:"#fffbeb",mistA:"#fbbf24",mistB:"#fef3c7",impact:"#fde047",spiral:.02,mistSpiral:.02,width:.42,breakup:.05}};class hi{constructor(){l(this,"group",new ae);l(this,"coreMesh");l(this,"mistMesh");l(this,"impactMesh");l(this,"crownMesh");l(this,"drops");l(this,"coreMat");l(this,"mistMat");l(this,"impactMat");l(this,"crownMat");l(this,"dropMat");l(this,"tmpDir",new S);l(this,"tmpLook",new S);const e=(c,u)=>{const h=new f(c,u,1,24,6,!0);return h.translate(0,.5,0),h.rotateX(Math.PI/2),h},s=(c,u,h)=>new le({transparent:!0,depthWrite:!1,side:ye,uniforms:{uTime:{value:0},uColorA:{value:new Q(c)},uColorB:{value:new Q(u)},uOpacity:{value:h},uSpiral:{value:0},uBreakup:{value:.5}},vertexShader:ii,fragmentShader:ai});this.coreMat=s("#38bdf8","#ffffff",.92),this.mistMat=s("#7dd3fc","#e0f2fe",.4),this.coreMesh=new M(e(.075,.012),this.coreMat),this.mistMesh=new M(e(.26,.02),this.mistMat);const t=`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,i=c=>new le({transparent:!0,depthWrite:!1,side:ye,uniforms:{uTime:{value:0},uColor:{value:new Q("#e0f7ff")},uOpacity:{value:.85}},vertexShader:t,fragmentShader:c});this.impactMat=i(oi),this.impactMesh=new M(new pe(.5,.5),this.impactMat),this.crownMat=i(ni);const a=new f(.2,.045,.16,28,1,!0);a.translate(0,.08,0),a.rotateX(Math.PI/2),this.crownMesh=new M(a,this.crownMat);const o=new Float32Array(tt);for(let c=0;c<tt;c++)o[c]=Math.random();const n=new Ee;n.setAttribute("position",new de(new Float32Array(tt*3),3)),n.setAttribute("aSeed",new de(o,1)),this.dropMat=new le({transparent:!0,depthWrite:!1,uniforms:{uTip:{value:new S},uImpact:{value:new S},uSide:{value:new S(1,0,0)},uUp:{value:new S(0,1,0)},uTime:{value:0},uSpread:{value:.12},uScale:{value:900},uColor:{value:new Q("#d8f3ff")},uOpacity:{value:.85}},vertexShader:ri,fragmentShader:li}),this.drops=new lt(n,this.dropMat),this.drops.frustumCulled=!1,this.group.add(this.mistMesh,this.coreMesh,this.drops,this.impactMesh,this.crownMesh),this.group.visible=!1}update(e,s,t,i,a,o,n,c,u="standard"){const h=e&&a!=="polish";if(this.group.visible=h,!h)return;const d=ci[a],v=Math.max(.22,s.distanceTo(t));this.coreMat.uniforms.uColorA.value.set(a==="water"&&c?"#0284c7":d.a),this.coreMat.uniforms.uColorB.value.set(d.b),this.mistMat.uniforms.uColorA.value.set(d.mistA),this.mistMat.uniforms.uColorB.value.set(d.mistB),this.impactMat.uniforms.uColor.value.set(d.impact),this.crownMat.uniforms.uColor.value.set(d.impact),this.dropMat.uniforms.uColor.value.set(a==="laser"?"#fde047":a==="stripper"?"#a7f3d0":a==="turbo"?"#fff3c4":"#dff5ff"),this.coreMat.uniforms.uSpiral.value=a==="water"&&c?.55:d.spiral,this.mistMat.uniforms.uSpiral.value=d.mistSpiral,this.coreMat.uniforms.uBreakup.value=d.breakup*.4,this.mistMat.uniforms.uBreakup.value=d.breakup;for(const b of[this.coreMat,this.mistMat,this.impactMat,this.crownMat,this.dropMat])b.uniforms.uTime.value=o;const m=a==="water"?u==="wide"?1.42:u==="pinpoint"?.62:1:1,w=d.width*m*(.85+n*.24)*(c?1.22:1),y=1+Math.sin(o*64)*.06+Math.sin(o*23)*.03;this.coreMesh.position.copy(s),this.coreMesh.lookAt(t),this.coreMesh.scale.set(w*y,w*y,v),this.mistMesh.position.copy(s),this.mistMesh.lookAt(t),this.mistMesh.scale.set(w*1.1*y,w*1.1*y,v);const C=this.tmpDir.subVectors(t,s).normalize(),T=this.dropMat.uniforms.uSide.value;if(T.set(0,1,0).cross(C).normalize(),this.dropMat.uniforms.uUp.value.crossVectors(C,T).normalize(),this.dropMat.uniforms.uTip.value.copy(s),this.dropMat.uniforms.uImpact.value.copy(t),this.dropMat.uniforms.uSpread.value=.1*w*(a==="foam"?1.6:1),i){this.impactMesh.visible=!0,this.crownMesh.visible=a!=="foam",this.impactMesh.position.copy(t).addScaledVector(i,.02),this.tmpLook.copy(t).add(i),this.impactMesh.lookAt(this.tmpLook);const b=w*(.95+Math.sin(o*48)*.1);this.impactMesh.scale.set(b,b,1),this.crownMesh.position.copy(t).addScaledVector(i,.01),this.crownMesh.lookAt(this.tmpLook);const k=w*(.9+Math.sin(o*31)*.12);this.crownMesh.scale.set(k,k,k*(a==="turbo"?1.3:1))}else this.impactMesh.visible=!1,this.crownMesh.visible=!1}}class ui extends ct{constructor(){super();const e=new g;e.deleteAttribute("uv");const s=new z({side:Ye}),t=new z,i=new it(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const a=new M(e,s);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);const o=new M(e,t);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const n=new M(e,t);n.position.set(-5.607,-.754,-.758),n.rotation.set(0,.994,0),n.scale.set(1.97,1.534,3.955),this.add(n);const c=new M(e,t);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);const u=new M(e,t);u.position.set(-2.017,.018,6.124),u.rotation.set(0,.333,0),u.scale.set(2.002,4.566,2.064),this.add(u);const h=new M(e,t);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const d=new M(e,t);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);const v=new M(e,ke(50));v.position.set(-16.116,14.37,8.208),v.scale.set(.1,2.428,2.739),this.add(v);const m=new M(e,ke(50));m.position.set(-16.109,18.021,-8.207),m.scale.set(.1,2.425,2.751),this.add(m);const w=new M(e,ke(17));w.position.set(14.904,12.198,-1.832),w.scale.set(.15,4.265,6.331),this.add(w);const y=new M(e,ke(43));y.position.set(-.462,8.89,14.52),y.scale.set(4.38,5.441,.088),this.add(y);const C=new M(e,ke(20));C.position.set(3.235,11.486,-12.541),C.scale.set(2.5,2,.1),this.add(C);const T=new M(e,ke(100));T.position.set(0,20,0),T.scale.set(1,.1,1),this.add(T)}dispose(){const e=new Set;this.traverse(s=>{s.isMesh&&(e.add(s.geometry),e.add(s.material))});for(const s of e)s.dispose()}}function ke(p){const e=new Me;return e.color.setScalar(p),e}const Pt={water:"#0ea5e9",foam:"#38bdf8",stripper:"#10b981",turbo:"#ef4444",laser:"#f97316",polish:"#fbbf24"};function di(p,e,s,t,i,a){const o=(s-p)*t-e*i,n=e+o*a;return[p+n*a,n]}class mi{constructor(){l(this,"group",new ae);l(this,"body",new ae);l(this,"barrelMat");l(this,"tipMat");l(this,"twinBarrelGroup",new ae);l(this,"turboRotor",new ae);l(this,"laserEmitter",new ae);l(this,"laserGlowMat");l(this,"foamBottle",new ae);l(this,"foamLiquid");l(this,"foamLiquidMat");l(this,"bufferPad",new ae);l(this,"trigger");l(this,"hose");l(this,"pos",new S);l(this,"vel",new S);l(this,"forward",new S);l(this,"right",new S);l(this,"up",new S);l(this,"target",new S);l(this,"tipLocal",new S(0,0,1.03));l(this,"initialised",!1);l(this,"kick",0);l(this,"kickVel",0);l(this,"swapAnim",0);l(this,"lastTool","water");l(this,"wasSpraying",!1);l(this,"triggerPull",0);l(this,"rotorSpeed",0);l(this,"padSpeed",0);l(this,"foamLevel",1);const e=Be("chrome"),s=Be("brass"),t=new z({map:e.map,bumpMap:e.bumpMap,bumpScale:.01,roughnessMap:e.roughnessMap,metalness:.95,roughness:.2});this.barrelMat=t;const i=new z({map:s.map,bumpMap:s.bumpMap,bumpScale:.012,roughnessMap:s.roughnessMap,metalness:.92,roughness:.26}),a=new z({color:"#1f2937",roughness:.78,metalness:.1}),o=new z({color:"#d97706",roughness:.45,metalness:.15});this.tipMat=new z({color:Pt.water,metalness:.6,roughness:.22});const n=(I,V,L,U=0)=>{const A=new M(I,V);return A.position.set(...L),A.rotation.x=U,this.body.add(A),A},c=Math.PI/2;n(new f(.058,.064,.34,20),a,[0,0,-.02],c),n(new f(.062,.062,.12,20),o,[0,0,.02],c);const u=n(new f(.044,.052,.28,14),a,[0,-.14,-.1]);u.rotation.x=-.34;for(let I=0;I<4;I++){const V=new M(new P(.049,.006,6,18),o);V.rotation.x=c,V.position.y=-.09+I*.05,u.add(V)}this.trigger=n(new g(.026,.1,.032),o,[0,-.09,-.02],.28),n(new P(.06,.008,6,16,Math.PI),a,[0,-.08,-.02]).rotation.set(0,c,Math.PI);const d=new Ve([new S(0,-.25,-.15),new S(.08,-.42,-.26),new S(.22,-.62,-.4),new S(.4,-.85,-.5)]);this.hose=n(new Re(d,18,.026,10,!1),a,[0,0,0]);const v=n(new f(.032,.032,.06,14),i,[0,-.27,-.16]);v.rotation.x=.6,n(new f(.028,.036,.72,18),t,[0,0,.44],c);for(let I=0;I<3;I++)n(new P(.035,.007,6,18),a,[0,0,.16+I*.035]);n(new f(.054,.054,.11,6),i,[0,0,.78],c),n(new f(.044,.052,.1,18),i,[0,0,.88],c),n(new we(.044,.12,18),this.tipMat,[0,0,.98],c);const m=new M(new f(.036,.058,.14,16),new z({color:"#dc2626",metalness:.5,roughness:.28}));m.rotation.x=c,this.turboRotor.add(m,new M(new g(.13,.022,.05),i),new M(new g(.022,.13,.05),i)),this.turboRotor.position.z=.96,this.body.add(this.turboRotor);const w=new M(new f(.022,.028,.68,16),i);w.rotation.x=c,w.position.set(.055,.018,.48);const y=new M(new we(.032,.1,14),this.tipMat);y.rotation.x=c,y.position.set(.055,.018,.87);const C=new M(new g(.08,.036,.06),i);C.position.set(.028,.01,.68),this.twinBarrelGroup.add(w,y,C),this.twinBarrelGroup.visible=!1,this.body.add(this.twinBarrelGroup),this.laserGlowMat=new z({color:"#fb923c",emissive:"#f97316",emissiveIntensity:2.2,roughness:.2,metalness:.4});const T=new M(new f(.048,.055,.16,16),a);T.rotation.x=c;const b=new M(new P(.052,.009,8,20),this.laserGlowMat);b.position.z=.03;const k=new M(new P(.044,.009,8,20),this.laserGlowMat);k.position.z=.08;const D=new M(new X(.03,12,10),this.laserGlowMat);D.position.z=.1,this.laserEmitter.add(T,b,k,D),this.laserEmitter.position.z=.94,this.laserEmitter.visible=!1,this.body.add(this.laserEmitter);const B=new M(new f(.078,.092,.24,18),new z({color:"#e0f2fe",roughness:.08,metalness:.05,transparent:!0,opacity:.45}));this.foamLiquidMat=new z({color:"#7dd3fc",roughness:.15,metalness:0,emissive:"#0c4a6e",emissiveIntensity:.25}),this.foamLiquid=new M(new f(.07,.084,.22,18),this.foamLiquidMat),this.foamLiquid.geometry.translate(0,.11,0),this.foamLiquid.position.y=-.11;const G=new M(new f(.038,.045,.09,14),i);G.position.y=.15,this.foamBottle.add(this.foamLiquid,B,G),this.foamBottle.position.set(0,-.16,.72),this.body.add(this.foamBottle);const F=new M(new f(.11,.11,.03,24),i);F.rotation.x=c;const E=new M(new f(.145,.135,.065,28),new z({color:"#fef3c7",roughness:.95,metalness:0}));E.rotation.x=c,E.position.z=.045;const R=new M(new P(.12,.018,6,24),E.material);R.position.z=.075,this.bufferPad.add(F,E,R),this.bufferPad.position.z=.99,this.body.add(this.bufferPad),this.group.add(this.body),this.setToolVisibility("water")}setVisualTier(e){this.twinBarrelGroup.visible=e==="twin",e==="standard"?this.barrelMat.color.set("#ffffff"):e==="brass"?this.barrelMat.color.set("#f5cb6e"):e==="titanium"?this.barrelMat.color.set("#93c5fd"):this.barrelMat.color.set("#fde047")}setToolVisibility(e){this.turboRotor.visible=e==="turbo",this.laserEmitter.visible=e==="laser",this.foamBottle.visible=e==="foam"||e==="stripper",this.bufferPad.visible=e==="polish",this.tipMat.color.set(Pt[e]),e==="stripper"?(this.foamLiquidMat.color.set("#34d399"),this.foamLiquidMat.emissive.set("#065f46")):(this.foamLiquidMat.color.set("#7dd3fc"),this.foamLiquidMat.emissive.set("#0c4a6e"))}update(e,s,t,i,a,o,n){i!==this.lastTool&&(this.lastTool=i,this.swapAnim=1),this.swapAnim=Math.max(0,this.swapAnim-a*3.2),this.swapAnim<.5&&this.setToolVisibility(i),i==="water"&&n&&this.tipMat.color.set("#f59e0b"),t&&!this.wasSpraying&&(this.kickVel+=i==="turbo"?9:6),this.wasSpraying=t,[this.kick,this.kickVel]=di(this.kick,this.kickVel,t?.25:0,220,16,a),e.getWorldDirection(this.forward),this.right.crossVectors(this.forward,e.up).normalize(),this.up.crossVectors(this.right,this.forward).normalize();const c=Math.sin(o*2.1)*.008+Math.sin(o*1.3)*.004,u=i==="turbo"?80:48,h=t?Math.sin(o*u)*.006+Math.sin(o*u*1.7)*.003:0,d=Math.sin(this.swapAnim*Math.PI)*.28,v=Math.min(1,Math.max(.56,e.aspect/1.55));this.target.copy(e.position).addScaledVector(this.forward,1.44-this.kick*.22).addScaledVector(this.right,.56*v+h).addScaledVector(this.up,-.39+c-d+Math.abs(h)*.5),this.initialised||(this.pos.copy(this.target),this.initialised=!0),this.vel.addScaledVector(this.target.clone().sub(this.pos).multiplyScalar(320).addScaledVector(this.vel,-30),a),this.pos.addScaledVector(this.vel,a),this.group.position.copy(this.pos),this.group.lookAt(s),this.body.rotation.set(-this.kick*.35,0,Math.sin(this.swapAnim*Math.PI)*.7+h*2),this.group.updateMatrixWorld(!0),this.triggerPull+=((t?1:0)-this.triggerPull)*Math.min(1,a*22),this.trigger.rotation.x=.24+this.triggerPull*.4;const w=i==="turbo"&&t?42:0;this.rotorSpeed+=(w-this.rotorSpeed)*Math.min(1,a*(w>0?4:1.2)),this.turboRotor.rotation.z+=this.rotorSpeed*a;const y=i==="polish"&&t?24:0;return this.padSpeed+=(y-this.padSpeed)*Math.min(1,a*(y>0?5:1.5)),this.bufferPad.rotation.z+=this.padSpeed*a,this.foamLevel=(i==="foam"||i==="stripper")&&t?Math.max(.25,this.foamLevel-a*.12):Math.min(1,this.foamLevel+a*.05),this.foamLiquid.scale.y=this.foamLevel,this.foamLiquid.rotation.z=Math.sin(o*9)*.04*this.triggerPull,this.laserGlowMat.emissiveIntensity=i==="laser"&&t?4.2+Math.sin(o*45)*.8:1.6,this.hose.rotation.z=Math.sin(o*1.6)*.04+this.vel.x*.02,this.tipLocal.clone().applyMatrix4(this.body.matrixWorld)}}function Ot(p,e){const s={uTime:{value:0},uWet:{value:e?0:1},uRain:{value:e?0:.25},uRadius:{value:1}},t=new z({color:p,roughness:.04,metalness:0,transparent:!0,opacity:e?.55:.82,depthWrite:!e,polygonOffset:e,polygonOffsetFactor:-1,envMapIntensity:1.6});return t.customProgramCacheKey=()=>e?"water_puddle_v1":"water_surface_v1",t.onBeforeCompile=i=>{Object.assign(i.uniforms,s),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vWaterXY;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWaterXY = position.xy;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
        varying vec2 vWaterXY;
        uniform float uTime;
        uniform float uWet;
        uniform float uRain;
        uniform float uRadius;
        float wHash(vec2 p) {
          vec3 p3 = fract(vec3(p.xyx) * 0.1031);
          p3 += dot(p3, p3.yzx + 33.33);
          return fract((p3.x + p3.y) * p3.z);
        }
        float wNoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(mix(wHash(i), wHash(i + vec2(1.0, 0.0)), u.x), mix(wHash(i + vec2(0.0, 1.0)), wHash(i + vec2(1.0, 1.0)), u.x), u.y);
        }
        float wRipples(vec2 p) {
          float h = 0.0;
          for (int k = 0; k < 6; k++) {
            float fk = float(k);
            float clock = uTime * (0.9 + fk * 0.13) + fk * 0.37;
            float cell = floor(clock);
            float age = fract(clock);
            vec2 c = (vec2(wHash(vec2(cell, fk)), wHash(vec2(fk, cell + 4.1))) * 2.0 - 1.0) * uRadius * 0.85;
            float r = length(p - c);
            float front = age * 0.55 * uRadius;
            h += sin((r - front) * 70.0 / uRadius) * exp(-abs(r - front) * 22.0 / uRadius) * (1.0 - age);
          }
          return h;
        }`).replace("#include <alphamap_fragment>",`#include <alphamap_fragment>
        float wPatch = wNoise(vWaterXY * 2.2 / uRadius + 3.0) * 0.6 + wNoise(vWaterXY * 5.0 / uRadius) * 0.4;
        float wCover = ${e?"smoothstep(1.0 - uWet * 0.95, 1.05 - uWet * 0.9, wPatch + 0.15)":"1.0"};
        diffuseColor.a *= wCover;
        if (diffuseColor.a < 0.004) discard;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        float wH = (wRipples(vWaterXY) * uRain * 0.015 + (wNoise(vWaterXY * 9.0 / uRadius + uTime * 0.3) - 0.5) * 0.004) * uRadius;
        vec3 wDx = dFdx(vViewPosition);
        vec3 wDy = dFdy(vViewPosition);
        vec3 wGrad = cross(wDy, normal) * dFdx(wH) + cross(normal, wDx) * dFdy(wH);
        float wDet = 1.0 / max(1e-5, abs(dot(wDx, cross(wDy, normal))));
        normal = normalize(normal - wGrad * wDet);`)},{material:t,uniforms:s}}function Vt(p,e=!1){const s=p[0].index!==null,t=new Set(Object.keys(p[0].attributes)),i=new Set(Object.keys(p[0].morphAttributes)),a={},o={},n=p[0].morphTargetsRelative,c=new Ee;let u=0;for(let h=0;h<p.length;++h){const d=p[h];let v=0;if(s!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in d.attributes){if(!t.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(d.attributes[m]),v++}if(v!==t.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(n!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in d.morphAttributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[m]===void 0&&(o[m]=[]),o[m].push(d.morphAttributes[m])}if(e){let m;if(s)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(u,m,h),u+=m}}if(s){let h=0;const d=[];for(let v=0;v<p.length;++v){const m=p[v].index;for(let w=0;w<m.count;++w)d.push(m.getX(w)+h);h+=p[v].attributes.position.count}c.setIndex(d)}for(const h in a){const d=Rt(a[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(const h in o){const d=o[h][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let v=0;v<d;++v){const m=[];for(let y=0;y<o[h].length;++y)m.push(o[h][y][v]);const w=Rt(m);if(!w)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(w)}}return c}function Rt(p){let e,s,t,i=-1,a=0;for(let u=0;u<p.length;++u){const h=p[u];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(s===void 0&&(s=h.itemSize),s!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(t===void 0&&(t=h.normalized),t!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=h.count*s}const o=new e(a),n=new de(o,s,t);let c=0;for(let u=0;u<p.length;++u){const h=p[u];if(h.isInterleavedBufferAttribute){const d=c/s;for(let v=0,m=h.count;v<m;v++)for(let w=0;w<s;w++){const y=h.getComponent(v,w);n.setComponent(v+d,w,y)}}else o.set(h.array,c);c+=h.count*s}return i!==void 0&&(n.gpuType=i),n}const Qe="",mt=`
  float aHash(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }
  float aNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(aHash(i), aHash(i + vec2(1.0, 0.0)), u.x), mix(aHash(i + vec2(0.0, 1.0)), aHash(i + vec2(1.0, 1.0)), u.x), u.y);
  }
  float aFbm(vec2 p) {
    float s = 0.0;
    float a = 0.5;
    for (int i = 0; i < 5; i++) { s += aNoise(p) * a; p *= 2.03; a *= 0.5; }
    return s;
  }
`,pt=`
  varying vec3 vWorld;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorld = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;function pi(p){return new le({uniforms:{uTime:{value:0},uDusk:{value:0},uCenter:{value:p.clone()}},vertexShader:pt,fragmentShader:`
      uniform float uTime;
      uniform float uDusk;
      uniform vec3 uCenter;
      varying vec3 vWorld;
      ${mt}
      void main() {
        vec2 p = vWorld.xy - uCenter.xy;           // window-local, ~[-0.83,0.83] x [-1.1,1.6]
        float h = clamp((p.y + 1.1) / 2.7, 0.0, 1.0);

        vec3 dayTop = vec3(0.32, 0.56, 0.86);
        vec3 dayHor = vec3(1.55, 1.38, 1.1);
        vec3 nightTop = vec3(0.01, 0.02, 0.06);
        vec3 nightHor = vec3(0.32, 0.17, 0.12);
        vec3 sky = mix(mix(dayHor, dayTop, smoothstep(0.15, 0.95, h)), mix(nightHor, nightTop, smoothstep(0.05, 0.7, h)), uDusk);

        // Sun glow from the upper right
        float sun = exp(-length(p - vec2(0.6, 1.05)) * 2.6);
        sky += vec3(1.6, 1.3, 0.85) * sun * (1.0 - uDusk);

        // Stars at dusk
        float star = step(0.995, aHash(floor(p * 90.0))) * smoothstep(0.35, 0.8, h);
        sky += vec3(star) * uDusk * (0.6 + 0.4 * sin(uTime * 3.0 + p.x * 50.0));

        // Drifting clouds
        vec2 cp = p * vec2(1.3, 2.6) + vec2(uTime * 0.025, 0.0);
        float cl = smoothstep(0.48, 0.78, aFbm(cp + aFbm(cp * 0.7) * 0.6)) * smoothstep(0.25, 0.6, h);
        vec3 cloudCol = mix(vec3(1.45, 1.38, 1.3), vec3(0.18, 0.16, 0.2), uDusk);
        sky = mix(sky, cloudCol, cl * 0.85);

        // Distant hazy hills
        float hill = -0.62 + aFbm(vec2(p.x * 1.6 + 3.0, 0.5)) * 0.32;
        float hillMask = smoothstep(hill + 0.01, hill - 0.01, p.y);
        vec3 hillCol = mix(vec3(0.55, 0.62, 0.5), vec3(0.03, 0.04, 0.06), uDusk);
        sky = mix(sky, hillCol, hillMask);

        // Nearby foliage swaying in the breeze (lower-left corner)
        float sway = sin(uTime * 1.3 + p.y * 2.0) * 0.03 + sin(uTime * 2.7 + p.x * 4.0) * 0.012;
        vec2 lp = p + vec2(sway, 0.0);
        float leaves = aFbm(lp * 5.5 + 11.0);
        float region = smoothstep(0.2, -0.55, lp.x + lp.y * 0.55 + 0.25);
        float foliage = smoothstep(0.42, 0.5, leaves * region + region * 0.25);
        vec3 leafCol = mix(vec3(0.12, 0.26, 0.08), vec3(0.32, 0.5, 0.16), smoothstep(0.5, 0.75, leaves));
        leafCol = mix(leafCol, vec3(0.01, 0.015, 0.01), uDusk);
        sky = mix(sky, leafCol, foliage);

        gl_FragColor = vec4(sky, 1.0);
        ${Qe}
      }
    `})}function fi(){return new le({transparent:!0,depthWrite:!1,blending:je,side:ye,uniforms:{uColor:{value:new Q("#ffe2b0")},uOpacity:{value:.13},uTime:{value:0},uSeed:{value:0}},vertexShader:pt,fragmentShader:`
      uniform vec3 uColor;
      uniform float uOpacity;
      uniform float uTime;
      uniform float uSeed;
      varying vec2 vUv;
      ${mt}
      void main() {
        float edge = pow(max(0.0, sin(clamp(vUv.x, 0.0, 1.0) * 3.14159265)), 1.8);
        float fade = smoothstep(0.0, 0.28, vUv.y) * smoothstep(1.0, 0.22, vUv.y);
        float shimmer = 0.65 + 0.35 * aNoise(vec2(vUv.x * 5.0 + uSeed, vUv.y * 1.5 - uTime * 0.08));
        float streak = 0.75 + 0.25 * aNoise(vec2(vUv.x * 18.0 + uSeed * 3.0, uTime * 0.05));
        vec2 sp = vec2(vUv.x * 60.0, vUv.y * 140.0 + uTime * 1.3);
        float speck = step(0.985, aHash(floor(sp))) * smoothstep(0.5, 0.0, length(fract(sp) - 0.5));
        float a = clamp(edge * fade * shimmer * streak * uOpacity + speck * edge * fade * 0.45, 0.0, 1.0);
        if (a < 0.002) discard;
        gl_FragColor = vec4(uColor, a);
        ${Qe}
      }
    `})}function gi(){return new le({transparent:!0,depthWrite:!1,blending:je,polygonOffset:!0,polygonOffsetFactor:-2,uniforms:{uColor:{value:new Q("#ffcf8a")},uOpacity:{value:.22},uTime:{value:0}},vertexShader:pt,fragmentShader:`
      uniform vec3 uColor;
      uniform float uOpacity;
      uniform float uTime;
      varying vec2 vUv;
      ${mt}
      void main() {
        // Window silhouette in patch space: rect 2x3 panes + arched top
        vec2 p = vUv * vec2(1.0, 1.6);
        float soft = 0.03;
        float rect = smoothstep(0.0, soft, p.x) * smoothstep(1.0, 1.0 - soft, p.x) * smoothstep(0.0, soft, p.y) * smoothstep(1.1, 1.1 - soft, p.y);
        float arch = smoothstep(0.5 + soft, 0.5 - soft, length(p - vec2(0.5, 1.1))) * step(1.1, p.y);
        float shape = max(rect, arch);
        float mv = smoothstep(0.02, 0.045, abs(p.x - 0.5));
        float mh = smoothstep(0.02, 0.045, abs(p.y - 0.5)) * smoothstep(0.02, 0.045, abs(p.y - 1.1));
        shape *= mv * mh;
        // Swaying leaf shadows
        vec2 lp = p * 4.0 + vec2(sin(uTime * 1.3) * 0.15, cos(uTime * 1.1) * 0.08);
        float leaves = smoothstep(0.5, 0.62, aFbm(lp + 7.0)) * smoothstep(0.6, 0.0, p.x + p.y * 0.3);
        shape *= 1.0 - leaves * 0.75;
        float flicker = 0.92 + 0.08 * aNoise(vec2(uTime * 0.6, 1.0));
        gl_FragColor = vec4(uColor, shape * uOpacity * flicker);
        ${Qe}
      }
    `})}function vi(p){const e=new Float32Array(p*3),s=new Float32Array(p);for(let o=0;o<p;o++)e[o*3]=(Math.random()-.5)*7.5,e[o*3+1]=Math.random(),e[o*3+2]=-3.4+Math.random()*4.8,s[o]=Math.random();const t=new Ee;t.setAttribute("position",new de(e,3)),t.setAttribute("aSeed",new de(s,1));const i=new le({transparent:!0,depthWrite:!1,blending:je,uniforms:{uTime:{value:0},uColor:{value:new Q("#fff1c9")},uBeamOrigin:{value:new S(2.4,2.6,-3.8)},uBeamDir:{value:new S(-.45,-.62,.64).normalize()},uOpacity:{value:.75}},vertexShader:`
      attribute float aSeed;
      uniform float uTime;
      uniform vec3 uBeamOrigin;
      uniform vec3 uBeamDir;
      varying float vA;
      void main() {
        float rise = fract(position.y + uTime * (0.012 + aSeed * 0.02));
        vec3 p = vec3(
          position.x + sin(uTime * 0.31 + aSeed * 40.0) * 0.25,
          -0.3 + rise * 3.9,
          position.z + cos(uTime * 0.27 + aSeed * 31.0) * 0.2
        );
        // Motes glow brightly only while drifting through the sunbeam
        vec3 rel = p - uBeamOrigin;
        float along = dot(rel, uBeamDir);
        float dist = length(rel - uBeamDir * along);
        float inBeam = smoothstep(1.1, 0.25, dist);
        float twinkle = 0.55 + 0.45 * sin(uTime * (1.5 + aSeed * 3.0) + aSeed * 20.0);
        vA = (0.15 + inBeam * 0.85) * twinkle * smoothstep(0.0, 0.1, rise) * smoothstep(1.0, 0.85, rise);
        vec4 mv = viewMatrix * vec4(p, 1.0);
        gl_PointSize = (0.022 + aSeed * 0.03) * 520.0 / max(0.5, -mv.z);
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform float uOpacity;
      varying float vA;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        float a = smoothstep(1.0, 0.0, d) * vA * uOpacity;
        if (a < 0.01) discard;
        gl_FragColor = vec4(uColor, a);
        ${Qe}
      }
    `}),a=new lt(t,i);return a.frustumCulled=!1,a}class At{constructor(){l(this,"buckets",new Map)}add(e,s,t=[0,0,0],i=[0,0,0],a=[1,1,1]){const o=new Xe().compose(new S(...t),new _e().setFromEuler(new Ue(...i)),new S(...a)),n=(e.index?e.toNonIndexed():e).applyMatrix4(o);n!==e&&e.dispose();const c=this.buckets.get(s)??[];c.push(n),this.buckets.set(s,c)}flush(e,s){for(const[t,i]of this.buckets){const a=Vt(i,!1);for(const n of i)n.dispose();if(!a)continue;const o=new M(a,t);o.castShadow=s,o.receiveShadow=!0,e.add(o)}this.buckets.clear()}}function Se(p,e,s,t){const i=Be(p);return new z({map:i.map,bumpMap:i.bumpMap,bumpScale:e,roughnessMap:i.roughnessMap,roughness:s,metalness:t})}function wi(){const p=document.createElement("canvas");p.width=32,p.height=32;const e=p.getContext("2d");e.fillStyle="#8a6a48",e.fillRect(0,0,32,32),e.fillStyle="#2b1d10",e.beginPath(),e.arc(16,16,4.5,0,Math.PI*2),e.fill();const s=new ut(p);return s.colorSpace=Gt,s.wrapS=qe,s.wrapT=qe,s.repeat.set(22,12),s.anisotropy=4,s}function yi(p,e){p.onBeforeCompile=s=>{s.uniforms.uTime=e,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float swayH = max(0.0, position.y);
        transformed.x += sin(uTime * 1.7 + position.z * 6.0) * 0.035 * swayH * swayH * 4.0;
        transformed.z += sin(uTime * 1.3 + position.x * 5.0) * 0.025 * swayH * swayH * 4.0;`)}}class bi{constructor(e){l(this,"windowGlowMat");l(this,"sunbeams",[]);l(this,"lightPatches",[]);l(this,"lampPivot",new ae);l(this,"lampBulbMat");l(this,"beamMats",[]);l(this,"patchMat");l(this,"dust");l(this,"bucketWater");l(this,"windTime",{value:0});const s=new At,t=new At,i=Se("courtyardPlaster",.03,.95,.02),a=Se("stoneTile",.035,.9,.04),o=Se("oakWood",.026,.7,.04),n=Se("darkIron",.02,.55,.8),c=Se("copper",.01,.32,.9),u=Se("brass",.012,.3,.9),h=Se("chrome",.01,.42,.85),d=new z({color:"#b91c1c",roughness:.45,metalness:.2}),v=new z({color:"#1f5130",roughness:.7,metalness:.05}),m=new z({color:"#b8653d",roughness:.92,metalness:0}),w=new z({color:"#efe3c6",roughness:.95,metalness:0}),y=new z({color:"#d4a85a",roughness:.95,metalness:0}),C=new M(new pe(24,24),a);C.rotation.x=-Math.PI/2,C.position.y=-2.05,C.receiveShadow=!0,e.add(C);const T=new M(new g(18,9,.4),i);T.position.set(0,2,-4.4),T.receiveShadow=!0,e.add(T),t.add(new g(16,1.3,.12),o,[0,-1.2,-4.16]),t.add(new g(16,.16,.22),o,[0,-.5,-4.12]),t.add(new g(16,.1,.16),o,[0,-1.84,-4.1]);for(let x=-7.5;x<=7.5;x+=.75)t.add(new g(.05,1.22,.03),o,[x,-1.2,-4.09]);const b=new S(2.35,1.65,-4.12);this.windowGlowMat=pi(b);const k=new M(new pe(1.65,1.85),this.windowGlowMat);k.position.set(b.x,b.y-.15,b.z);const D=new M(new xe(.825,32,0,Math.PI),this.windowGlowMat);D.position.set(b.x,b.y+.775,b.z),e.add(k,D);const B=(x,j,fe)=>[b.x+x,b.y+j,b.z+fe];t.add(new g(.14,1.95,.18),o,B(-.84,-.15,.04)),t.add(new g(.14,1.95,.18),o,B(.84,-.15,.04)),t.add(new g(2.1,.12,.34),o,B(0,-1.12,.1)),t.add(new g(1.9,.06,.2),o,B(0,-1.2,.06)),t.add(new P(.84,.08,10,32,Math.PI),o,B(0,.78,.04)),t.add(new g(.06,2.65,.1),o,B(0,.24,.05)),t.add(new g(1.65,.06,.1),o,B(0,.76,.05)),t.add(new g(1.65,.06,.1),o,B(0,-.16,.05)),t.add(new g(.05,.14,.05),n,B(.07,.3,.12));for(const x of[-.85,.5])t.add(new g(.1,.05,.05),n,B(-.8,x,.13));const G=new We([[.001,0],[.13,0],[.15,.04],[.17,.24],[.19,.26],[.19,.3],[.16,.3]].map(([x,j])=>new ee(x,j)),20);t.add(G,m,B(-.48,-1.06,.12));const F=new z({color:"#3f7a2a",roughness:.6,metalness:0,side:ye,emissive:"#0d2006",emissiveIntensity:.4});yi(F,this.windTime);const E=[],R=new ds;R.moveTo(0,0),R.quadraticCurveTo(.06,.12,0,.32),R.quadraticCurveTo(-.06,.12,0,0);for(let x=0;x<11;x++){const j=new ms(R,4),fe=x/11*Math.PI*2,Ke=.25+x%3*.2;j.applyMatrix4(new Xe().makeRotationX(-Ke)),j.applyMatrix4(new Xe().makeRotationY(fe)),j.scale(1,.8+x%4*.12,1),E.push(j)}const I=new M(Vt(E,!1),F);I.position.set(...B(-.48,-.78,.12)),I.castShadow=!0,e.add(I);for(let x=0;x<3;x++){const j=fi();j.uniforms.uSeed.value=x*3.7,j.uniforms.uOpacity.value=x===1?.15:.09;const fe=new M(new pe(x===1?2.3:1.3,6.4),j);fe.position.set(1.25+x*.45,1.35,-1.85+x*.4),fe.rotation.set(.22,-.32,.46),e.add(fe),this.sunbeams.push(fe),this.beamMats.push(j)}this.patchMat=gi();const V=new M(new pe(1.7,2.6),this.patchMat);V.rotation.set(-Math.PI/2,0,.5),V.position.set(.9,-2.04,-1.1);const L=new M(new pe(1.2,1.7),this.patchMat);L.rotation.set(-Math.PI/2,0,.45),L.position.set(-1.9,-.175,.6),e.add(V,L),this.lightPatches.push(V,L),s.add(new g(2.65,.12,.5),o,[-2.45,1.55,-3.92]);for(const x of[-3.35,-1.55])t.add(new g(.09,.34,.06),n,[x,1.32,-4.16]),t.add(new g(.09,.06,.42),n,[x,1.46,-3.98]),t.add(new f(.014,.014,.44,6),n,[x,1.3,-3.98],[.68,0,0]);const U=new z({color:"#8f653b",roughness:.92,metalness:0}),A=[{x:-3.28,r:.145,h:.44,color:"#135d78",opacity:.88},{x:-2.84,r:.125,h:.52,color:"#1b5e36",opacity:.86},{x:-1.96,r:.135,h:.46,color:"#7c3f18",opacity:.88},{x:-1.56,r:.14,h:.34,color:"#b8c4cf",opacity:.92}];for(const x of A){const j=new _t({color:x.color,roughness:.1,metalness:.04,clearcoat:1,clearcoatRoughness:.06,transparent:!0,opacity:x.opacity,envMapIntensity:2.1}),fe=[[.002,0],[x.r*.95,0],[x.r,x.h*.06],[x.r*.98,x.h*.62],[x.r*.84,x.h*.76],[x.r*.42,x.h*.86],[x.r*.4,x.h*1.02],[x.r*.48,x.h*1.06],[x.r*.44,x.h*1.12]],Ke=new We(fe.map(([Ht,Nt])=>new ee(Ht,Nt)),24);s.add(Ke,j,[x.x,1.61,-3.9]),s.add(new f(x.r*1.005,x.r*1.005,x.h*.34,24),w,[x.x,1.61+x.h*.36,-3.9]),s.add(new f(x.r*.33,x.r*.3,.075,14),U,[x.x,1.61+x.h*1.13,-3.9])}const W=document.createElement("canvas");W.width=64,W.height=64;const O=W.getContext("2d"),_=O.createRadialGradient(32,32,6,32,32,32);_.addColorStop(0,"rgba(18, 12, 6, 0.45)"),_.addColorStop(1,"rgba(18, 12, 6, 0.0)"),O.fillStyle=_,O.fillRect(0,0,64,64);const q=new Me({map:new ut(W),transparent:!0,depthWrite:!1}),te=new M(new pe(3.1,1.8),q);te.position.set(-2.45,.5,-4.19);const ce=new M(new pe(3.2,.7),q);ce.position.set(-2.45,1.38,-4.19);const he=new M(new pe(2.6,.6),q);he.position.set(2.35,.44,-4.19),e.add(te,ce,he),s.add(new f(.15,.17,.26,18),u,[-2.42,1.74,-3.9]),s.add(new we(.15,.1,18),u,[-2.42,1.92,-3.9]),s.add(new f(.012,.025,.42,8),u,[-2.28,2,-3.9],[0,0,-1]);const me=new z({map:wi(),roughness:.85,metalness:0}),K=new M(new g(2.4,1.15,.04),me);K.position.set(-2.45,.55,-4.17),K.receiveShadow=!0,e.add(K),t.add(new g(2.5,.06,.06),o,[-2.45,1.14,-4.15]),t.add(new g(2.5,.06,.06),o,[-2.45,-.04,-4.15]),t.add(new g(.05,.5,.02),h,[-3.3,.55,-4.12],[0,0,.12]),t.add(new P(.06,.022,6,14,Math.PI*1.6),h,[-3.27,.82,-4.12],[0,0,.6]);for(const[x,j]of[[-2.85,-.08],[-2.55,.06]])t.add(new g(.1,.36,.05),o,[x,.5,-4.11],[0,0,j]),t.add(new g(.12,.2,.08),y,[x,.25,-4.1],[0,0,j]);for(let x=0;x<4;x++)t.add(new P(.24,.025,8,28),v,[-1.9+x*.015,.52-x*.02,-4.1+x*.012]);t.add(new f(.03,.03,.1,8),n,[-1.9,.78,-4.1],[Math.PI/2,0,0]),t.add(new f(.06,.07,.26,14),new z({color:"#f59e0b",roughness:.35}),[-1.5,.45,-4.08]),t.add(new g(.06,.08,.1),n,[-1.5,.62,-4.08]);const se=(x,j,fe)=>t.add(new f(.045,.045,x,12),c,j,fe);se(9,[.2,3.05,-4.1],[0,0,Math.PI/2]),se(3.2,[3.75,1.45,-4.1],[0,0,0]);for(const x of[-3.6,-1.2,1.2])t.add(new g(.08,.14,.12),n,[x,3.05,-4.16]);t.add(new X(.07,12,8),c,[3.75,3.05,-4.1]),t.add(new f(.07,.07,.16,12),u,[3.75,.95,-4.05]),t.add(new P(.15,.022,8,24),d,[3.75,.95,-3.92]);for(let x=0;x<4;x++)t.add(new g(.28,.018,.018),d,[3.75,.95,-3.92],[0,0,x*Math.PI/4]);t.add(new f(.13,.13,.06,20),u,[3.75,2.2,-4.04],[Math.PI/2,0,0]),t.add(new xe(.105,20),w,[3.75,2.2,-4]),s.add(new f(.54,.48,1.38,24),o,[-3.35,-1.35,-2.85]);for(const x of[-1.72,-1.35,-.96])s.add(new P(.52,.026,8,28),n,[-3.35,x,-2.85],[Math.PI/2,0,0]);const Y=-2.35,$=-1.25,Z=new We([[.001,0],[.2,0],[.26,.34],[.275,.35],[.265,.36],[.245,.02]].map(([x,j])=>new ee(x,j)),28);s.add(Z,h,[Y,-.18,$]),s.add(new P(.27,.008,6,28,Math.PI),h,[Y,.17,$],[0,.4,0]),this.bucketWater=Ot("#2b4a57",!1),this.bucketWater.uniforms.uRadius.value=.25;const J=new M(new xe(.255,28),this.bucketWater.material);J.rotation.x=-Math.PI/2,J.position.set(Y,.11,$),e.add(J),s.add(new g(.42,.05,.12),o,[Y+.35,-.13,$+.3],[0,.5,.15]),s.add(new g(.38,.06,.1),y,[Y+.35,-.17,$+.3],[0,.5,.15]),this.lampPivot.position.set(0,5.2,.35);const ie=new M(new f(.012,.012,1.3,6),n);ie.position.y=-.65;const oe=new M(new we(.42,.32,28,1,!0),u);oe.material=u.clone(),oe.material.side=ye,oe.position.y=-1.36,this.lampBulbMat=new z({color:"#fff4d6",emissive:"#ffcf7a",emissiveIntensity:2.2});const Ce=new M(new X(.1,16,12),this.lampBulbMat);Ce.position.y=-1.48,this.lampPivot.add(ie,oe,Ce),e.add(this.lampPivot),s.flush(e,!0),t.flush(e,!1),this.dust=vi(110),e.add(this.dust)}setDusk(e){this.windowGlowMat.uniforms.uDusk.value=e?1:0;for(const s of this.sunbeams)s.visible=!e;for(const s of this.lightPatches)s.visible=!e;this.dust.material.uniforms.uOpacity.value=e?.3:.75,this.lampBulbMat.emissiveIntensity=e?4.5:1.6}update(e){this.windTime.value=e,this.windowGlowMat.uniforms.uTime.value=e;for(const s of this.beamMats)s.uniforms.uTime.value=e;this.patchMat.uniforms.uTime.value=e,this.dust.material.uniforms.uTime.value=e,this.bucketWater.uniforms.uTime.value=e,this.lampPivot.rotation.z=Math.sin(e*.9)*.035,this.lampPivot.rotation.x=Math.sin(e*.7+1.3)*.025}}const ve={light:{skyTop:"#7cb1d4",skyMid:"#f2e6cf",skyBottom:"#cba979",fog:"#e6d3b2",fogDensity:.009,sun:2.55,sunColor:"#ffe2ad",hemi:.36,lamp:1.35,spot:12.5,spotColor:"#fff0cf",env:.68,exposure:.98,isDark:!1},dusk:{skyTop:"#0d1626",skyMid:"#1d2d46",skyBottom:"#151210",fog:"#161f2e",fogDensity:.028,sun:.62,sunColor:"#ffba7c",hemi:.18,lamp:7.5,spot:24,spotColor:"#fff0cf",env:.36,exposure:1.04,isDark:!0},harbor:{skyTop:"#0b2235",skyMid:"#1f4961",skyBottom:"#132430",fog:"#1b3a4b",fogDensity:.024,sun:1.05,sunColor:"#a8dcff",hemi:.28,lamp:6.2,spot:20,spotColor:"#d9f2ff",env:.52,exposure:1.02,isDark:!0},museum:{skyTop:"#0c0a18",skyMid:"#1c1830",skyBottom:"#100d18",fog:"#141122",fogDensity:.026,sun:.48,sunColor:"#ffe5a3",hemi:.2,lamp:6,spot:32,spotColor:"#ffefc2",env:.58,exposure:1.06,isDark:!0}};function Mi(){const p=document.createElement("canvas");p.width=128,p.height=128;const e=p.getContext("2d"),s=e.createRadialGradient(64,64,8,64,64,62);s.addColorStop(0,"rgba(10, 7, 4, 0.78)"),s.addColorStop(.52,"rgba(10, 7, 4, 0.36)"),s.addColorStop(1,"rgba(10, 7, 4, 0.0)"),e.fillStyle=s,e.fillRect(0,0,128,128);const t=new ut(p);return t.needsUpdate=!0,t}const xi=.35,Ti=.06;class Si{constructor(e){l(this,"scene");l(this,"turntableGroup");l(this,"nozzleGroup");l(this,"decor");l(this,"nozzle");l(this,"puddle");l(this,"relicShadow");l(this,"relicShadowMat");l(this,"ledRing");l(this,"ledFillLight");l(this,"gaugeNeedle");l(this,"needleAngle",1.15);l(this,"needleVel",0);l(this,"sunLight");l(this,"heroSpot");l(this,"hemiLight");l(this,"rimLight");l(this,"lampLight");l(this,"skyMat");l(this,"renderer");this.renderer=e,this.scene=new ct,this.scene.fog=new yt(ve.light.fog,ve.light.fogDensity);const s=new ps(e);this.scene.environment=s.fromScene(new ui,.035).texture,this.scene.environmentIntensity=ve.light.env,s.dispose(),this.skyMat=new le({side:Ye,depthWrite:!1,uniforms:{uTopColor:{value:new Q(ve.light.skyTop)},uMidColor:{value:new Q(ve.light.skyMid)},uBottomColor:{value:new Q(ve.light.skyBottom)}},vertexShader:`
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform vec3 uTopColor;
        uniform vec3 uMidColor;
        uniform vec3 uBottomColor;
        varying vec3 vWorldPos;
        void main() {
          float h = normalize(vWorldPos).y;
          vec3 col = h > 0.0
            ? mix(uMidColor, uTopColor, smoothstep(0.0, 0.62, h))
            : mix(uMidColor, uBottomColor, smoothstep(0.0, -0.45, h));
          gl_FragColor = vec4(col, 1.0);
        }
      `}),this.scene.add(new M(new X(28,24,16),this.skyMat)),this.hemiLight=new fs("#fff0d6","#6b4f35",ve.light.hemi),this.scene.add(this.hemiLight),this.sunLight=new bt(ve.light.sunColor,ve.light.sun),this.sunLight.position.set(4.8,7.6,4.6),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(2048,2048),this.sunLight.shadow.camera.near=1,this.sunLight.shadow.camera.far=22;const t=3.4;this.sunLight.shadow.camera.left=-t,this.sunLight.shadow.camera.right=t,this.sunLight.shadow.camera.top=t,this.sunLight.shadow.camera.bottom=-t,this.sunLight.shadow.bias=-4e-4,this.sunLight.shadow.normalBias=.02,this.sunLight.shadow.radius=3,this.scene.add(this.sunLight),this.rimLight=new bt("#bfe3ff",.7),this.rimLight.position.set(-4.6,3.6,-4.4),this.scene.add(this.rimLight),this.lampLight=new it("#ffca7a",ve.light.lamp,0,2),this.lampLight.position.set(0,3.72,.35),this.scene.add(this.lampLight),this.heroSpot=new gs("#fff0cf",14,12,Math.PI*.24,.65,1.5),this.heroSpot.position.set(-1.6,4.6,2.8),this.heroSpot.target.position.set(0,.9,0),this.scene.add(this.heroSpot,this.heroSpot.target),this.decor=new bi(this.scene);const{turntableGroup:i,gaugeNeedle:a}=this.buildWorkbench();this.turntableGroup=i,this.gaugeNeedle=a;const o=Mi();this.relicShadowMat=new Me({map:o,transparent:!0,opacity:.78,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),this.relicShadow=new M(new pe(2,2),this.relicShadowMat),this.relicShadow.rotation.x=-Math.PI/2,this.relicShadow.position.y=.002,this.turntableGroup.add(this.relicShadow),this.puddle=Ot("#22323c",!0),this.puddle.uniforms.uRadius.value=1.44;const n=new M(new xe(1.44,64),this.puddle.material);n.rotation.x=-Math.PI/2,n.position.y=.004,n.renderOrder=1,this.turntableGroup.add(n),this.ledRing=new M(new P(1.52,.024,10,72),new z({color:"#fef3c7",emissive:"#fbbf24",emissiveIntensity:2.8,roughness:.2})),this.ledRing.rotation.x=Math.PI/2,this.ledRing.position.y=.006,this.ledRing.visible=!1,this.turntableGroup.add(this.ledRing),this.ledFillLight=new it("#ffe7b3",0,5.5,1.8),this.ledFillLight.position.set(0,.35,1.35),this.scene.add(this.ledFillLight);const c=(u,h,d,v,m=.62)=>{const w=new M(new pe(d,v),new Me({map:o,transparent:!0,opacity:m,depthWrite:!1}));w.rotation.x=-Math.PI/2,w.position.set(u,-.176,h),this.scene.add(w)};c(2.45,-1.15,.92,.78,.68),c(-2.22,1.25,.68,.62,.58),c(-2.35,-1.25,.88,.88,.62),c(-1.98,-.95,.62,.36,.45),this.nozzle=new mi,this.nozzleGroup=this.nozzle.group,this.scene.add(this.nozzleGroup)}buildWorkbench(){const e=R=>Be(R),s=e("benchOak"),t=new z({map:s.map,bumpMap:s.bumpMap,bumpScale:.04,roughnessMap:s.roughnessMap,roughness:.72,metalness:.03}),i=e("darkIron"),a=new z({map:i.map,bumpMap:i.bumpMap,bumpScale:.022,roughnessMap:i.roughnessMap,roughness:.55,metalness:.8}),o=e("brass"),n=new z({map:o.map,bumpMap:o.bumpMap,bumpScale:.014,roughnessMap:o.roughnessMap,roughness:.3,metalness:.9}),c=e("turntableSteel"),u=new z({map:c.map,bumpMap:c.bumpMap,bumpScale:.03,roughnessMap:c.roughnessMap,roughness:.42,metalness:.75}),h=(R,I,V,L,U,A=!1)=>{const W=new M(R,I);return W.position.set(V,L,U),W.castShadow=A,W.receiveShadow=!0,this.scene.add(W),W};h(new g(6.4,.34,4),t,0,-.35,0,!0),h(new g(6.1,.3,.08),t,0,-.66,1.88),h(new g(6.46,.14,.09),a,0,-.35,2.02);for(let R=0;R<9;R++){const I=h(new f(.03,.03,.03,6),n,-2.9+R*.725,-.35,2.075);I.rotation.x=Math.PI/2}for(const[R,I]of[[-2.75,-1.6],[2.75,-1.6],[-2.75,1.6],[2.75,1.6]])h(new g(.26,1.65,.26),a,R,-1.32,I),h(new g(.32,.06,.32),a,R,-2.02,I);h(new g(5.3,.08,3),t,0,-1.7,0);for(const R of[-1.6,1.6])h(new g(5.3,.1,.08),a,0,-1.45,R);const d=new ae;d.position.set(2.45,-.04,-1.15),d.rotation.y=-.52;const v=[[new f(.24,.27,.07,28),a,0,-.11,0],[new g(.38,.22,.28),a,.02,.02,0],[new f(.11,.12,.28,18),a,.18,.02,0,[Math.PI/2,0,0]],[new g(.11,.32,.34),a,-.19,.08,0],[new g(.1,.3,.34),a,-.04,.07,0],[new g(.028,.1,.32),n,-.25,.18,0],[new g(.028,.1,.32),n,-.1,.17,0],[new f(.036,.036,.56,16),u,.05,.01,0,[0,0,Math.PI/2]],[new f(.055,.055,.08,16),n,.31,.01,0,[0,0,Math.PI/2]],[new f(.018,.018,.46,12),n,.34,.01,0,[Math.PI/2,0,0]],[new X(.032,12,10),n,.34,.01,.23],[new X(.032,12,10),n,.34,.01,-.23]];for(const[R,I,V,L,U,A]of v){const W=new M(R,I);W.position.set(V,L,U),A&&W.rotation.set(...A),W.castShadow=!0,W.receiveShadow=!0,d.add(W)}this.scene.add(d),h(new f(1.66,1.76,.16,64),a,0,-.14,0);const m=h(new P(1.66,.045,14,72),n,0,-.06,0);m.rotation.x=Math.PI/2;const w=new ae,y=new M(new f(1.5,1.54,.14,64),u);y.position.y=-.07,y.receiveShadow=!0,y.castShadow=!0,w.add(y);for(let R=0;R<12;R++){const I=R*Math.PI*2/12,V=new M(new f(.055,.065,.05,6),n);V.position.set(Math.cos(I)*1.4,-.005,Math.sin(I)*1.4),w.add(V)}this.scene.add(w);const C=new ae;C.position.set(-2.22,-.02,1.25),C.rotation.y=.46;const T=-.36,b=new M(new f(.26,.28,.14,32),n);b.rotation.x=Math.PI/2+T,b.castShadow=!0,C.add(b);const k=new ae;k.position.set(0,.03,.068),k.rotation.x=T,k.add(new M(new xe(.21,32),new Me({color:"#fff9ec"})));const D=new Me({color:"#3b2f22"}),B=new Me({color:"#dc2626"});for(let R=0;R<=10;R++){const I=-1.15+R/10*2.3,V=new M(new pe(.012,R%5===0?.05:.03),R>=8?B:D);V.position.set(-Math.sin(I)*.17,Math.cos(I)*.17,.002),V.rotation.z=I,k.add(V)}const G=new M(new g(.018,.17,.008),B);G.geometry.translate(0,.06,0),G.position.z=.01,k.add(G);const F=new M(new xe(.025,16),new Me({color:"#1f2937"}));F.position.z=.012,k.add(F);const E=new M(new xe(.215,32),new z({color:"#ffffff",transparent:!0,opacity:.12,roughness:.02,metalness:0,envMapIntensity:2}));return E.position.z=.02,k.add(E),C.add(k),this.scene.add(C),{turntableGroup:w,gaugeNeedle:G}}setRelicShadow(e,s){const t=Math.max(.75,e*1.18);this.relicShadow.scale.set(t,t,1),this.relicShadowMat.opacity=s}setTurntableLed(e){this.ledRing.visible=e,this.ledFillLight.intensity=e?3.2:0}setNozzleVisualTier(e){this.nozzle.setVisualTier(e)}setTheme(e){const s=ve[e]??ve.dusk;this.skyMat.uniforms.uTopColor.value.set(s.skyTop),this.skyMat.uniforms.uMidColor.value.set(s.skyMid),this.skyMat.uniforms.uBottomColor.value.set(s.skyBottom),this.scene.fog=new yt(s.fog,s.fogDensity),this.sunLight.intensity=s.sun,this.sunLight.color.set(s.sunColor),this.hemiLight.intensity=s.hemi,this.lampLight.intensity=s.lamp,this.heroSpot.intensity=s.spot,this.heroSpot.color.set(s.spotColor),this.scene.environmentIntensity=s.env,this.renderer.toneMappingExposure=s.exposure,this.decor.setDusk(s.isDark)}setQuality(e,s){const t=e==="high";this.sunLight.castShadow=t,s.setPixelRatio(Math.min(window.devicePixelRatio||1,t?2:1.35))}updateEnvironment(e,s){this.decor.update(s),this.lampLight.position.x=Math.sin(this.decor.lampPivot.rotation.z)*-1.48,this.lampLight.position.z=.35+Math.sin(this.decor.lampPivot.rotation.x)*1.48;const t=this.puddle.uniforms;t.uTime.value=s,t.uWet.value=Math.max(0,t.uWet.value-e*Ti),t.uRain.value=Math.max(0,t.uRain.value-e*1.5)}updateNozzle(e,s,t,i,a,o,n){if(t&&i!=="polish"){const h=this.puddle.uniforms;h.uWet.value=Math.min(1,h.uWet.value+a*xi),h.uRain.value=1}const u=((t?-1.15+(i==="turbo"?.28:0)+(n?.35:0)+Math.sin(o*34)*.06:1.15)-this.needleAngle)*160-this.needleVel*11;return this.needleVel+=u*a,this.needleAngle+=this.needleVel*a,this.gaugeNeedle.rotation.z=this.needleAngle,this.nozzle.update(e,s,t,i,a,o,n)}}const Ci="https://sdk.crazygames.com/crazygames-sdk-v3.js";class ki{constructor(){l(this,"isPortalHost");l(this,"sdk",null);l(this,"initialized",!1);l(this,"loadingStarted",!1);l(this,"loadingStopped",!1);l(this,"isPlaying",!1);l(this,"isAdActive",!1);l(this,"portalMuted",!1);l(this,"onPauseForAd",null);l(this,"onResumeFromAd",null);l(this,"onPortalMuteChange",null);this.isPortalHost=typeof window<"u"&&/(^|\.)crazygames\.com$/i.test(window.location.hostname)}get available(){return!!this.sdk}bindAudioLifecycle(e,s){this.onPauseForAd=e,this.onResumeFromAd=s}bindPortalMuteHandler(e){this.onPortalMuteChange=e,e(this.portalMuted)}async init(){if(this.initialized||(this.initialized=!0,!this.isPortalHost))return;window.CrazyGames?.SDK||await this.loadSdk();const e=window.CrazyGames?.SDK;if(e)try{await e.init(),this.sdk=e,this.syncPortalSettings()}catch{this.sdk=null}}async loadSdk(){if(typeof document>"u")return;const e=document.querySelector("script[data-crazygames-sdk]");if(e){if(window.CrazyGames?.SDK)return;await new Promise(s=>{e.addEventListener("load",()=>s(),{once:!0}),e.addEventListener("error",()=>s(),{once:!0})});return}await new Promise(s=>{const t=document.createElement("script");t.src=Ci,t.async=!0,t.dataset.crazygamesSdk="true",t.addEventListener("load",()=>s(),{once:!0}),t.addEventListener("error",()=>s(),{once:!0}),document.head.appendChild(t)})}syncPortalSettings(){if(this.sdk?.game)try{const e=!!this.sdk.game.settings?.muteAudio;this.portalMuted=e,this.onPortalMuteChange?.(e),this.sdk.game.addSettingsChangeListener?.(s=>{typeof s?.muteAudio=="boolean"&&(this.portalMuted=s.muteAudio,this.onPortalMuteChange?.(this.portalMuted))})}catch{}}loadingStart(){if(!this.loadingStarted){this.loadingStarted=!0;try{this.sdk?.game?.loadingStart?.()}catch{}}}loadingStop(){if(!this.loadingStopped){this.loadingStopped=!0;try{this.sdk?.game?.loadingStop?.()}catch{}}}gameplayStart(){if(!this.isPlaying){this.isPlaying=!0;try{this.sdk?.game?.gameplayStart()}catch{}}}gameplayStop(){if(this.isPlaying){this.isPlaying=!1;try{this.sdk?.game?.gameplayStop()}catch{}}}happytime(){try{this.sdk?.game?.happytime()}catch{}}get adActive(){return this.isAdActive}requestMidgameAd(){return new Promise(e=>{if(!this.sdk?.ad||this.isAdActive){e();return}const s=this.isPlaying;this.gameplayStop(),this.isAdActive=!0,this.onPauseForAd?.();let t=!1;const i=()=>{t||(t=!0,this.isAdActive=!1,this.onResumeFromAd?.(),s&&this.gameplayStart(),e())},a=setTimeout(i,8e3);try{this.sdk.ad.requestAd("midgame",{adStarted:()=>{clearTimeout(a)},adFinished:()=>{clearTimeout(a),i()},adError:()=>{clearTimeout(a),i()}})}catch{clearTimeout(a),i()}})}requestRewardedAd(){return new Promise(e=>{if(this.isAdActive){e(!1);return}if(!this.sdk?.ad||this.sdk.environment==="local"){e(!0);return}const s=this.isPlaying;this.gameplayStop(),this.isAdActive=!0,this.onPauseForAd?.();let t=!1;const i=a=>{t||(t=!0,this.isAdActive=!1,this.onResumeFromAd?.(),s&&this.gameplayStart(),e(a))};try{this.sdk.ad.requestAd("rewarded",{adStarted:()=>{},adFinished:()=>i(!0),adError:()=>i(!1)})}catch{i(!1)}})}saveData(e,s){try{this.sdk?.data?.setItem(e,s)}catch{}try{localStorage.setItem(e,s)}catch{}}loadData(e){try{const s=this.sdk?.data?.getItem(e);if(s)return s}catch{}try{return localStorage.getItem(e)}catch{return null}}removeData(e){try{this.sdk?.data?.removeItem(e)}catch{}try{localStorage.removeItem(e)}catch{}}}const N=new ki;class Pi{constructor(){l(this,"active");if(typeof window>"u"){this.active=!1;return}const e=window.location.hostname;this.active=!!window.GamePix&&(/(^|\.)gamepix\.com$/i.test(e)||e==="localhost"||e==="127.0.0.1")}get available(){return this.active}get sdk(){return this.active&&window.GamePix?window.GamePix:null}loading(e){try{this.sdk?.lifecycle.loading(e)}catch{}}loaded(){try{this.sdk?.lifecycle.loaded()}catch{}}gameStart(){try{this.sdk?.lifecycle.gameStart()}catch{}}happyMoment(e){try{this.sdk?.happyMoment(e)}catch{}}bindPauseResume(e,s){const t=this.sdk;if(t){try{t.events.on("pause",e),t.events.on("resume",s)}catch{}try{t.pause=e,t.resume=s}catch{}}}bindAudioControls(e,s){const t=this.sdk;if(t){try{t.events.on("soundOff",e),t.events.on("soundOn",s)}catch{}try{t.soundOff=e,t.soundOn=s}catch{}}}async interstitial(){const e=this.sdk;if(e)try{await e.ads.interstitial()}catch{}}async reward(){const e=this.sdk;if(!e)return!1;try{return!!(await e.ads.reward())?.success}catch{return!1}}}const ue=new Pi,st="grime_and_gleam_3d_v1",rt=[{id:"original",name:"Original Craft",swatch:"#d97706",bonusPct:0},{id:"gold",name:"Royal Gold Leaf",swatch:"#facc15",bonusPct:12},{id:"platinum",name:"Brushed Platinum",swatch:"#cbd5e1",bonusPct:12},{id:"emerald",name:"Emerald Enamel",swatch:"#10b981",bonusPct:15},{id:"obsidian",name:"Obsidian Forge",swatch:"#334155",bonusPct:15}],Bt=[{title:"Apprentice",minContracts:0,bonusPct:0},{title:"Tinkerer",minContracts:3,bonusPct:5},{title:"Craftsman",minContracts:7,bonusPct:10},{title:"Master Artisan",minContracts:13,bonusPct:18},{title:"Chief Restorer",minContracts:20,bonusPct:26},{title:"Grand Curator",minContracts:28,bonusPct:35}],Oe=[{id:"first-gleam",title:"First Gleam",description:"Restore your first antique relic to 100%.",rewardCoins:70,target:1,metric:"contracts"},{id:"courtyard-clear",title:"Courtyard Keeper",description:"Restore 5 unique relics.",rewardCoins:160,target:5,metric:"relicsUnique"},{id:"salvage-captain",title:"Maritime Salvager",description:"Restore 10 unique relics across Tier 1 & 2.",rewardCoins:280,target:10,metric:"relicsUnique"},{id:"royal-scholar",title:"Observatory Scholar",description:"Restore 15 unique relics.",rewardCoins:420,target:15,metric:"relicsUnique"},{id:"industrial-pro",title:"Garage Master",description:"Restore 20 unique relics.",rewardCoins:600,target:20,metric:"relicsUnique"},{id:"grand-curator",title:"Grand Museum Curator",description:"Restore all 25 unique antique relics!",rewardCoins:1200,target:25,metric:"relicsUnique"},{id:"detail-20",title:"Detail Artisan",description:"Clean 20 individual relic parts.",rewardCoins:110,target:20,metric:"parts"},{id:"detail-75",title:"Perfectionist",description:"Clean 75 individual relic parts.",rewardCoins:300,target:75,metric:"parts"},{id:"crust-10",title:"Barnacle Breaker",description:"Shatter 10 physical 3D crust chunks.",rewardCoins:140,target:10,metric:"crusts"},{id:"crust-45",title:"Crust Demolisher",description:"Shatter 45 physical 3D crust chunks.",rewardCoins:340,target:45,metric:"crusts"},{id:"gear-5",title:"Workshop Engineer",description:"Purchase 5 workshop upgrades.",rewardCoins:150,target:5,metric:"upgrades"},{id:"gear-15",title:"Master Rig Builder",description:"Purchase 15 workshop upgrades.",rewardCoins:400,target:15,metric:"upgrades"},{id:"full-arsenal",title:"Full 6-Tool Arsenal",description:"Unlock all 6 specialized restoration tools.",rewardCoins:350,target:6,metric:"tools"},{id:"combo-5",title:"Flow Virtuoso",description:"Reach a 3.0x combo streak 5 times.",rewardCoins:140,target:5,metric:"combo3"},{id:"rush-1",title:"Rush Specialist",description:"Beat the clock on a Rush Mode contract.",rewardCoins:180,target:1,metric:"rush"},{id:"rush-5",title:"Speed Restorer",description:"Clear 5 Rush Mode contracts.",rewardCoins:420,target:5,metric:"rush"},{id:"eco-1",title:"Eco Precisionist",description:"Complete an Eco-Water Challenge contract.",rewardCoins:220,target:1,metric:"eco"},{id:"zen-3",title:"Zen Craftsman",description:"Complete 3 Zen Endless Vault orders.",rewardCoins:260,target:3,metric:"zen"},{id:"custom-finish",title:"Bespoke Finisher",description:"Apply 3 custom collector finishes.",rewardCoins:240,target:3,metric:"finishes"},{id:"fortune-10k",title:"Collector Fortune",description:"Earn 10,000 lifetime workshop coins.",rewardCoins:650,target:1e4,metric:"coins"}],Fe=[{id:"nozzleWidth",name:"Wide Fan Nozzle",icon:"📐",description:"Expands spray coverage width (+20% per level) so every pass clears more grime.",maxLevel:5,baseCost:85,costMultiplier:1.65},{id:"pumpPressure",name:"Hydraulic Pump",icon:"⚙️",description:"Boosts PSI stripping power (+26% per level) for rapid mud, paint, and rust blasting.",maxLevel:5,baseCost:110,costMultiplier:1.7},{id:"foamPotency",name:"Chemical Formula",icon:"◎",description:"Strengthens Active Foam & Stripper Gel (+32% per level) to melt crust, moss & paint.",maxLevel:5,baseCost:125,costMultiplier:1.65},{id:"stripperUnlock",name:"Paint Stripper Gel",icon:"🧪",description:"Unlocks Tool #3: dissolves peeling paint & sticky engine grease 5x faster.",maxLevel:1,baseCost:190,costMultiplier:1,isToolUnlock:"stripper"},{id:"turboUnlock",name:"Turbo Rotary Lance",icon:"🌀",description:"Unlocks Tool #4: spinning high-PSI jet that shreds rust & shatters 3D barnacle crust.",maxLevel:1,baseCost:260,costMultiplier:1,isToolUnlock:"turbo"},{id:"laserUnlock",name:"Thermal Rust Laser",icon:"🔥",description:"Unlocks Tool #5: focused heat beam that vaporizes heavy rust, tar & 3D crust cleanly.",maxLevel:1,baseCost:480,costMultiplier:1,isToolUnlock:"laser"},{id:"polisherUnlock",name:"Mirror Buffer Wheel",icon:"✨",description:"Unlocks Tool #6: buffs clean metal & ceramic for +35% shine auction bonus.",maxLevel:1,baseCost:340,costMultiplier:1,isToolUnlock:"polish"},{id:"twinJet",name:"Twin Dual-Jet Lance",icon:"⚡",description:"Upgrades your 3D lance to a twin-barrel pro rig (+30% spray width & +25% PSI)!",maxLevel:1,baseCost:720,costMultiplier:1},{id:"ledTurntable",name:"LED Halo Turntable",icon:"💡",description:"Adds a warm inspection LED ring to the turntable, brightening crevices & undersides.",maxLevel:1,baseCost:310,costMultiplier:1},{id:"waterTank",name:"Pressurized Eco Tank",icon:"💧",description:"Increases Eco-Water Challenge tank capacity (+25% per level) for precision runs.",maxLevel:4,baseCost:170,costMultiplier:1.65},{id:"finishesUnlock",name:"Collector Finishes",icon:"🎨",description:"Unlocks Gold Leaf, Platinum, Emerald & Obsidian custom finishes (+12-15% value)!",maxLevel:1,baseCost:420,costMultiplier:1},{id:"contractBonus",name:"Artisan Reputation",icon:"🏆",description:"Attracts wealthier collectors: +20% coin payout per level on all contracts.",maxLevel:5,baseCost:150,costMultiplier:1.75}],re=[{id:"brass-lantern",index:0,name:"Harbor Brass Lantern",tier:1,tierLabel:"TIER 1 • COURTYARD",subtitle:"Mud & Harbor Soot",flavor:"Recovered from an old lighthouse pier. Its brass frame gleams beneath decades of silt.",basePayout:120,rushTimeSec:75,ecoWaterBudget:100,mudIntensity:.92,rustIntensity:0,rustType:"rust"},{id:"vintage-kettle",index:1,name:"Enamel Hearth Kettle",tier:1,tierLabel:"TIER 1 • COURTYARD",subtitle:"Soot & Light Surface Rust",flavor:"A crimson-enameled copper kettle coated in hearth ash and light oxidation.",basePayout:175,rushTimeSec:85,ecoWaterBudget:105,mudIntensity:.85,rustIntensity:.35,rustType:"rust",recommendedToolHint:"Active Foam (2) melts orange rust fast before rinsing with Water (1)!"},{id:"terracotta-amphora",index:2,name:"Cobalt Garden Amphora",tier:1,tierLabel:"TIER 1 • COURTYARD",subtitle:"Caked Clay & Garden Moss",flavor:"Hand-glazed cobalt and ivory ceramic buried in a courtyard garden for half a century.",basePayout:225,rushTimeSec:95,ecoWaterBudget:110,mudIntensity:.88,rustIntensity:.55,rustType:"moss",recommendedToolHint:"Soak green moss with Active Foam (2), then blast clean with Water Jet!"},{id:"copper-oil-can",index:3,name:"Vintage Copper Oil Can",tier:1,tierLabel:"TIER 1 • COURTYARD",subtitle:"Machine Oil & Grease",flavor:"A long-spouted railway oiler slick with decades of darkened lubricant and workshop dust.",basePayout:260,rushTimeSec:90,ecoWaterBudget:105,mudIntensity:.82,rustIntensity:.62,rustType:"grease",recommendedToolHint:"Unlock Stripper Gel (3) or switch Fan Angle (F) to 0° Pinpoint for sticky grease!"},{id:"garden-sundial",index:4,name:"Cast-Iron Garden Sundial",tier:1,tierLabel:"TIER 1 • COURTYARD",subtitle:"Dried Earth & 3D Clods",flavor:"An engraved bronze dial plate resting on a carved stone plinth covered in hardened earth.",basePayout:300,rushTimeSec:100,ecoWaterBudget:115,mudIntensity:.86,rustIntensity:.58,rustType:"moss",crustCount:6,crustColor:5194803,recommendedToolHint:"Blast the 3D mud clods off with 0° Pinpoint (F) or Turbo Jet for bonus coins!"},{id:"bronze-cannon",index:5,name:"Maritime Bronze Cannon",tier:2,tierLabel:"TIER 2 • SALVAGE",subtitle:"Seabed Silt & Heavy Rust",flavor:"Hauled up from a coastal shoal. Heavy oak carriage and ringed bronze barrel.",basePayout:345,rushTimeSec:115,ecoWaterBudget:120,mudIntensity:.9,rustIntensity:.72,rustType:"rust",crustCount:7,crustColor:7289115,recommendedToolHint:"Unlock Turbo Jet (4) in Upgrades or pre-soak with Foam to strip heavy rust!"},{id:"classic-wheel",index:6,name:"Classic Alloy Wheel",tier:2,tierLabel:"TIER 2 • SALVAGE",subtitle:"Road Tar & Brake Rust",flavor:"A vintage spoked rally wheel caked in hardened bitumen and rusted brake dust.",basePayout:400,rushTimeSec:110,ecoWaterBudget:120,mudIntensity:.92,rustIntensity:.76,rustType:"tar",crustCount:6,crustColor:1973538},{id:"iron-anchor",index:7,name:"Harbor Forged Anchor",tier:2,tierLabel:"TIER 2 • SALVAGE",subtitle:"Deep Silt & Barnacle Crust",flavor:"Forged iron shank and timber stock encrusted with stubborn coastal growth.",basePayout:460,rushTimeSec:120,ecoWaterBudget:125,mudIntensity:.88,rustIntensity:.82,rustType:"moss",crustCount:9,crustColor:4938819},{id:"ship-telegraph",index:8,name:"Brass Ship Telegraph",tier:2,tierLabel:"TIER 2 • SALVAGE",subtitle:"Peeling Hull Paint & Salt",flavor:"A twin-handle bridge engine-order telegraph rescued from a retired coastal steamer.",basePayout:520,rushTimeSec:120,ecoWaterBudget:125,mudIntensity:.84,rustIntensity:.8,rustType:"paint",crustCount:7,crustColor:3894892,recommendedToolHint:"Stripper Gel (3) melts peeling hull paint right off the brass dial!"},{id:"diving-helmet",index:9,name:"Deep-Sea Diving Helmet",tier:2,tierLabel:"TIER 2 • SALVAGE",subtitle:"Sea Verdigris & Barnacles",flavor:"A bolted Mark-V copper & brass diving helmet with protective bronze viewport grilles.",basePayout:580,rushTimeSec:125,ecoWaterBudget:130,mudIntensity:.86,rustIntensity:.84,rustType:"verdigris",crustCount:10,crustColor:3694931},{id:"brass-astrolabe",index:10,name:"Grand Brass Astrolabe",tier:3,tierLabel:"TIER 3 • OBSERVATORY",subtitle:"Century Tarnish & Verdigris",flavor:"A precision astronomical instrument of engraved brass rings on a marble stand.",basePayout:640,rushTimeSec:130,ecoWaterBudget:130,mudIntensity:.85,rustIntensity:.86,rustType:"verdigris"},{id:"steam-locomotive",index:11,name:"Brass Steam Locomotive",tier:3,tierLabel:"TIER 3 • OBSERVATORY",subtitle:"Boiler Scale, Coal & Rust",flavor:"A museum-grade scale locomotive model with riveted brass boiler and spoked drive wheels.",basePayout:720,rushTimeSec:145,ecoWaterBudget:140,mudIntensity:.94,rustIntensity:.88,rustType:"rust",crustCount:8,crustColor:3155488},{id:"brass-sextant",index:12,name:"Navigator Brass Sextant",tier:3,tierLabel:"TIER 3 • OBSERVATORY",subtitle:"Salt Oxidation & Tarnish",flavor:"An heirloom maritime sextant with graduated arc, sighting telescope, and index mirror.",basePayout:790,rushTimeSec:130,ecoWaterBudget:130,mudIntensity:.82,rustIntensity:.86,rustType:"verdigris",crustCount:6,crustColor:2975832},{id:"fanoos-lantern",index:13,name:"Geometric Fanoos Lantern",tier:3,tierLabel:"TIER 3 • OBSERVATORY",subtitle:"Lamp Soot & Flaking Paint",flavor:"An intricate octagonal courtyard lantern with pierced brass dome and warm crystal panes.",basePayout:860,rushTimeSec:135,ecoWaterBudget:135,mudIntensity:.88,rustIntensity:.82,rustType:"paint",crustCount:7,crustColor:6048306},{id:"tripod-telescope",index:14,name:"Observatory Brass Telescope",tier:3,tierLabel:"TIER 3 • OBSERVATORY",subtitle:"Verdigris & Dust Crust",flavor:"A refracting brass astronomical telescope mounted on a turned mahogany & brass tripod.",basePayout:940,rushTimeSec:145,ecoWaterBudget:140,mudIntensity:.86,rustIntensity:.88,rustType:"verdigris",crustCount:8,crustColor:3237464,recommendedToolHint:"Try the Thermal Rust Laser (5) to vaporize heavy oxidation instantly!"},{id:"v8-engine",index:15,name:"Cast-Iron V8 Engine Block",tier:4,tierLabel:"TIER 4 • GARAGE",subtitle:"Thick Oil Grease & Carbon",flavor:"A classic dual-bank V8 block with chrome valve covers, intake manifold, and belt pulleys.",basePayout:1040,rushTimeSec:150,ecoWaterBudget:150,mudIntensity:.92,rustIntensity:.9,rustType:"grease",crustCount:10,crustColor:1775900,recommendedToolHint:"Coat thick oil grease with Stripper Gel (3) or burn through with Thermal Laser (5)!"},{id:"forge-anvil",index:16,name:"Blacksmith Anvil & Vise",tier:4,tierLabel:"TIER 4 • GARAGE",subtitle:"Forge Scale & Deep Rust",flavor:"A 200-pound horned steel anvil seated on a banded oak stump with forged hammer & tongs.",basePayout:1120,rushTimeSec:140,ecoWaterBudget:145,mudIntensity:.9,rustIntensity:.92,rustType:"rust",crustCount:9,crustColor:7024404},{id:"espresso-machine",index:17,name:"Brass Lever Espresso Rig",tier:4,tierLabel:"TIER 4 • GARAGE",subtitle:"Peeling Enamel & Tarnish",flavor:"A 1950s café vertical-boiler espresso machine crowned with a copper dome and twin levers.",basePayout:1210,rushTimeSec:145,ecoWaterBudget:145,mudIntensity:.86,rustIntensity:.88,rustType:"paint",crustCount:7,crustColor:4549481},{id:"vintage-typewriter",index:18,name:"Mechanical Iron Typewriter",tier:4,tierLabel:"TIER 4 • GARAGE",subtitle:"Ink Grease & Flaking Paint",flavor:"A heavy cast-frame desk typewriter with stepped brass keycaps, carriage roller, and return lever.",basePayout:1300,rushTimeSec:150,ecoWaterBudget:150,mudIntensity:.88,rustIntensity:.88,rustType:"grease",crustCount:8,crustColor:2368040},{id:"fire-extinguisher",index:19,name:"Antique Copper Extinguisher",tier:4,tierLabel:"TIER 4 • GARAGE",subtitle:"Verdigris & Peeling Paint",flavor:"A riveted soda-acid fire cylinder with brass pressure valve, rubber hose, and nozzle.",basePayout:1390,rushTimeSec:140,ecoWaterBudget:145,mudIntensity:.9,rustIntensity:.9,rustType:"paint",crustCount:8,crustColor:3894888},{id:"vault-door",index:20,name:"Antique Bank Vault Door",tier:5,tierLabel:"TIER 5 • GRAND RELICS",subtitle:"Heavy Rust & 3D Scale",flavor:"A reinforced steel vault door with brass spoke wheel and locking bolts—swings open once restored!",basePayout:1550,rushTimeSec:160,ecoWaterBudget:160,mudIntensity:.94,rustIntensity:.92,rustType:"rust",crustCount:11,crustColor:7024404,specialAnim:"vaultDoor"},{id:"ship-propeller",index:21,name:"Ocean Liner Propeller",tier:5,tierLabel:"TIER 5 • GRAND RELICS",subtitle:"Thick Barnacles & Moss",flavor:"A massive four-bladed cast manganese-bronze marine propeller hauled from deep harbor silt.",basePayout:1680,rushTimeSec:160,ecoWaterBudget:160,mudIntensity:.92,rustIntensity:.94,rustType:"moss",crustCount:12,crustColor:4544573,specialAnim:"propeller"},{id:"iron-streetlamp",index:22,name:"Ornate Iron Streetlamp",tier:5,tierLabel:"TIER 5 • GRAND RELICS",subtitle:"Peeling Paint & Ivy Moss",flavor:"A fluted Victorian cast-iron lamp post topped with a hexagonal brass-and-glass lantern head.",basePayout:1820,rushTimeSec:165,ecoWaterBudget:160,mudIntensity:.9,rustIntensity:.92,rustType:"paint",crustCount:10,crustColor:3826778},{id:"grandfather-clock",index:23,name:"Grandfather Clock Frame",tier:5,tierLabel:"TIER 5 • GRAND RELICS",subtitle:"Aged Varnish & Verdigris",flavor:"A tall carved mahogany clock case housing a gleaming brass dial and swinging brass pendulum.",basePayout:1980,rushTimeSec:170,ecoWaterBudget:165,mudIntensity:.92,rustIntensity:.9,rustType:"verdigris",crustCount:9,crustColor:4865325,specialAnim:"pendulum"},{id:"tractor-grille",index:24,name:"Vintage Tractor Grille",tier:5,tierLabel:"TIER 5 • GRAND RELICS",subtitle:"Field Clay, Tar & Paint",flavor:"The iconic front nose, slatted brass radiator grille, and dual headlamps of a 1948 farm tractor.",basePayout:2200,rushTimeSec:175,ecoWaterBudget:170,mudIntensity:.96,rustIntensity:.94,rustType:"tar",crustCount:12,crustColor:4140315}],Et=["rust","moss","verdigris","tar","paint","grease"],Ri={rust:"Extreme Iron Rust",moss:"Overgrown Sea Moss",verdigris:"Deep Bronze Verdigris",tar:"Hardened Road Tar",paint:"Blistering Old Paint",grease:"Heavy Engine Grease"};function It(p,e){const s=Math.max(1,Math.min(re.length,p)),t=re[Math.abs(e)%s],i=Et[Math.abs(e*7+3)%Et.length];return{...t,name:`${t.name}`,tierLabel:"ZEN VAULT • ENDLESS",subtitle:`Zen Order • ${Ri[i]}`,basePayout:Math.round(t.basePayout*1.35+90),mudIntensity:.92,rustIntensity:.85,rustType:i,crustCount:Math.max(6,t.crustCount??8)}}function Lt(){const p={};for(const e of Oe)p[e.id]={unlocked:!1,claimed:!1};return{version:2,coins:0,totalEarned:0,contractsCompleted:0,partsCleanedTotal:0,crustsBrokenTotal:0,rushClearedTotal:0,ecoClearedTotal:0,zenClearedTotal:0,combo3Count:0,finishesAppliedTotal:0,currentRelicIndex:0,unlockedTools:{water:!0,foam:!1,stripper:!1,turbo:!1,laser:!1,polish:!1},upgrades:{nozzleWidth:0,pumpPressure:0,foamPotency:0,stripperUnlock:0,turboUnlock:0,laserUnlock:0,polisherUnlock:0,twinJet:0,ledTurntable:0,waterTank:0,finishesUnlock:0,contractBonus:0},records:{},achievements:p,onboardingDone:!1,settings:{volume:.8,muted:!1,theme:"dusk",quality:"high"}}}class Ai{constructor(){l(this,"state");this.state=this.load()}load(){const e=N.loadData(st),s=Lt();if(!e)return s;try{const t=JSON.parse(e),i={...s,...t,version:2,unlockedTools:{...s.unlockedTools,...t.unlockedTools??{}},upgrades:{...s.upgrades,...t.upgrades??{}},records:{...t.records??{}},achievements:{...s.achievements,...t.achievements??{}},settings:{...s.settings,...t.settings??{}}};return i.currentRelicIndex=Math.max(0,Math.min(re.length-1,i.currentRelicIndex)),i}catch{return s}}save(){N.saveData(st,JSON.stringify(this.state))}reset(){N.removeData(st),this.state=Lt(),this.save()}getUpgradeCost(e){const s=Fe.find(i=>i.id===e),t=this.state.upgrades[e]??0;return Math.round(s.baseCost*Math.pow(s.costMultiplier,t))}canAffordAnyUpgrade(){return Fe.some(e=>(this.state.upgrades[e.id]??0)>=e.maxLevel?!1:this.state.coins>=this.getUpgradeCost(e.id))}buyUpgrade(e){const s=Fe.find(a=>a.id===e);if(!s)return!1;const t=this.state.upgrades[e]??0;if(t>=s.maxLevel)return!1;const i=this.getUpgradeCost(e);return this.state.coins<i?!1:(this.state.coins-=i,this.state.upgrades[e]=t+1,s.isToolUnlock&&(this.state.unlockedTools[s.isToolUnlock]=!0),this.evaluateAchievements(),this.save(),!0)}isRelicUnlocked(e){if(e===0)return!0;const s=re[e-1];return!!(s&&this.state.records[s.id]?.completed)}getUnlockedRelicCount(){let e=0;for(let s=0;s<re.length;s++)this.isRelicUnlocked(s)&&e++;return e}getCompletedUniqueRelics(){return re.filter(e=>this.state.records[e.id]?.completed)}unlockTool(e){this.state.unlockedTools[e]||(this.state.unlockedTools[e]=!0,this.evaluateAchievements(),this.save())}getRank(){let e=Bt[0];for(const s of Bt)this.state.contractsCompleted>=s.minContracts&&(e=s);return e}getTotalUpgradeLevels(){let e=0;for(const s of Fe)e+=this.state.upgrades[s.id]??0;return e}getNozzleVisualTier(){if((this.state.upgrades.twinJet??0)>0)return"twin";const e=this.getTotalUpgradeLevels();return e>=10?"titanium":e>=4?"brass":"standard"}getMuseumValuation(){let e=0;for(const t of re){const i=this.state.records[t.id];if(!i?.completed)continue;const o=1+(rt.find(c=>c.id===(i.finishCoat??"original"))?.bonusPct??0)/100,n=1+(i.stars-1)*.15;e+=Math.round(t.basePayout*2.5*o*n)}const s=Math.min(40,Math.floor(e/1400)*2);return{totalValue:e,curatorBonusPct:s}}getAchievementProgress(e){switch(e.metric){case"contracts":return this.state.contractsCompleted;case"parts":return this.state.partsCleanedTotal;case"crusts":return this.state.crustsBrokenTotal;case"upgrades":return this.getTotalUpgradeLevels();case"rush":return this.state.rushClearedTotal;case"eco":return this.state.ecoClearedTotal;case"zen":return this.state.zenClearedTotal;case"combo3":return this.state.combo3Count;case"coins":return this.state.totalEarned;case"tools":return Object.values(this.state.unlockedTools).filter(Boolean).length;case"relicsUnique":return this.getCompletedUniqueRelics().length;case"finishes":return this.state.finishesAppliedTotal}}evaluateAchievements(){const e=[];for(const s of Oe){const t=this.state.achievements[s.id]??{unlocked:!1,claimed:!1};!t.unlocked&&this.getAchievementProgress(s)>=s.target&&(t.unlocked=!0,this.state.achievements[s.id]=t,e.push(s))}return e}hasClaimableAchievement(){return Oe.some(e=>{const s=this.state.achievements[e.id];return!!(s?.unlocked&&!s.claimed)})}claimAchievement(e){const s=Oe.find(i=>i.id===e),t=this.state.achievements[e];return!s||!t?.unlocked||t.claimed?0:(t.claimed=!0,this.state.coins+=s.rewardCoins,this.state.totalEarned+=s.rewardCoins,this.save(),s.rewardCoins)}getNozzleRadiusMultiplier(){const e=(this.state.upgrades.twinJet??0)>0?1.28:1;return(1+(this.state.upgrades.nozzleWidth??0)*.2)*e}getPumpPowerMultiplier(){const e=(this.state.upgrades.twinJet??0)>0?1.22:1;return(1+(this.state.upgrades.pumpPressure??0)*.26)*e}getFoamPowerMultiplier(){return 1+(this.state.upgrades.foamPotency??0)*.32}getWaterTankMultiplier(){return 1+(this.state.upgrades.waterTank??0)*.25}getPayoutMultiplier(){const e=1+(this.state.upgrades.contractBonus??0)*.2,s=this.getRank().bonusPct/100,t=this.getMuseumValuation().curatorBonusPct/100;return e*(1+s+t)}}const Dt=[{elevation:.38,distanceMult:1},{elevation:.94,distanceMult:1.04},{elevation:.14,distanceMult:.92}];class Bi{constructor(e){l(this,"canvas");l(this,"renderer");l(this,"camera");l(this,"composer");l(this,"bloomPass");l(this,"fxaaPass");l(this,"finishPass");l(this,"useBloom",!0);l(this,"workshop");l(this,"sprayVFX");l(this,"particles");l(this,"foley",new Bs);l(this,"save",new Ai);l(this,"currentRelicDef",re[0]);l(this,"currentRelic",null);l(this,"relicParts",[]);l(this,"relicDropAnim",0);l(this,"relicBaseY",0);l(this,"activeTool","water");l(this,"nozzleFan","standard");l(this,"gameMode","career");l(this,"zenSeed",1);l(this,"ecoWaterMax",100);l(this,"ecoWaterLeft",100);l(this,"started",!1);l(this,"paused",!1);l(this,"contractComplete",!1);l(this,"celebrating",!1);l(this,"vaultOpenProgress",0);l(this,"beforeAfterActive",!1);l(this,"beforeAfterSplit",.5);l(this,"draggingDivider",!1);l(this,"showroomActive",!1);l(this,"showroomList",[]);l(this,"showroomIdx",0);l(this,"activeTierFilter","all");l(this,"rushMode",!1);l(this,"rushTimeLeft",0);l(this,"contractElapsed",0);l(this,"surgeTimeLeft",0);l(this,"doubleClaimed",!1);l(this,"lastPayoutTotal",0);l(this,"turntableAngle",Math.PI*.72);l(this,"turntableTargetVel",0);l(this,"autoSpin",!1);l(this,"camPresetIdx",0);l(this,"camDistanceScale",1);l(this,"currentCamPos",new S(0,2.2,4.2));l(this,"currentLookAt",new S(0,.95,0));l(this,"camShake",0);l(this,"pointerNDC",new ee(0,0));l(this,"pointerScreen",{x:window.innerWidth*.5,y:window.innerHeight*.5});l(this,"isSpraying",!1);l(this,"isRotatingDrag",!1);l(this,"lastDragX",0);l(this,"activeTouches",new Map);l(this,"lastTwoFingerX",0);l(this,"isTouchInput",!1);l(this,"keysDown",new Set);l(this,"btnRotDir",0);l(this,"raycaster",new Ut);l(this,"aimWorldPoint",new S(0,.9,0));l(this,"radarTimer",0);l(this,"particleAccum",0);l(this,"dripTimer",0);l(this,"dripPoint",new S);l(this,"dripTmp",new S);l(this,"dripDown",new S(0,-1,0));l(this,"landedDust",!1);l(this,"cleanGlintAccum",0);l(this,"comboCharge",0);l(this,"comboMultiplier",1);l(this,"lastMilestoneStep",0);l(this,"inspectingMasterpiece",!1);l(this,"onboardStep",0);l(this,"hasRotatedOnce",!1);l(this,"rustHintShown",!1);l(this,"clock",new zt);l(this,"elapsed",0);l(this,"hudSyncAccum",0);l(this,"el",{reticle:document.getElementById("spray-reticle"),floating:document.getElementById("floating-layer"),titleScreen:document.getElementById("title-screen"),hud:document.getElementById("hud"),btnPlay:document.getElementById("btn-play"),btnPlayLabel:document.getElementById("btn-play-label"),coins:document.getElementById("hud-coins"),coinPill:document.querySelector(".coin-pill"),comboPill:document.getElementById("hud-combo-pill"),tierBadge:document.getElementById("hud-tier-badge"),relicName:document.getElementById("hud-relic-name"),rushTimer:document.getElementById("hud-rush-timer"),rushTime:document.getElementById("hud-rush-time"),ecoTank:document.getElementById("hud-eco-tank"),ecoPct:document.getElementById("hud-eco-pct"),rankPill:document.getElementById("hud-rank-pill"),crustCounter:document.getElementById("crust-counter"),crustLeft:document.getElementById("crust-left"),btnFanAngle:document.getElementById("btn-fan-angle"),cleanLabel:document.getElementById("hud-clean-label"),cleanPct:document.getElementById("hud-clean-pct"),progressFill:document.getElementById("hud-progress-fill"),partsDots:document.getElementById("hud-parts-dots"),partsList:document.getElementById("parts-list"),onboardingToast:document.getElementById("onboarding-toast"),onboardingTitle:document.getElementById("onboarding-title"),onboardingDesc:document.getElementById("onboarding-desc"),btnTurboBoost:document.getElementById("btn-turbo-boost"),surgeActivePill:document.getElementById("surge-active-pill"),surgeTimeLeft:document.getElementById("surge-time-left"),shopNotifDot:document.getElementById("shop-notif-dot"),achNotifDot:document.getElementById("ach-notif-dot"),btnRadar:document.getElementById("btn-radar"),btnAutoSpin:document.getElementById("btn-auto-spin"),iconSoundOn:document.getElementById("icon-sound-on"),iconSoundOff:document.getElementById("icon-sound-off"),completeModal:document.getElementById("complete-modal"),completeTitle:document.getElementById("complete-relic-title"),completeStars:document.getElementById("complete-stars"),completeFlavor:document.getElementById("complete-flavor"),finishPickerRow:document.getElementById("finish-picker-row"),payoutBase:document.getElementById("payout-base"),payoutBonus:document.getElementById("payout-bonus"),payoutTotal:document.getElementById("payout-total"),btnDoublePayout:document.getElementById("btn-double-payout"),doublePayoutAmount:document.getElementById("double-payout-amount"),btnNextRelic:document.getElementById("btn-next-relic"),btnBeforeAfter:document.getElementById("btn-before-after"),btnInspect360:document.getElementById("btn-inspect-360"),inspectBar:document.getElementById("inspect-bar"),btnExitInspect:document.getElementById("btn-exit-inspect"),btnReplayRush:document.getElementById("btn-replay-rush"),btnReplayEco:document.getElementById("btn-replay-eco"),beforeAfterOverlay:document.getElementById("before-after-overlay"),baDivider:document.getElementById("ba-divider"),btnExitBa:document.getElementById("btn-exit-ba"),showroomOverlay:document.getElementById("showroom-overlay"),showroomCount:document.getElementById("showroom-count"),showroomValue:document.getElementById("showroom-value"),showroomBonus:document.getElementById("showroom-bonus"),showroomRelicName:document.getElementById("showroom-relic-name"),showroomRelicSub:document.getElementById("showroom-relic-sub"),shopModal:document.getElementById("shop-modal"),shopCoins:document.getElementById("shop-coins"),shopGrid:document.getElementById("shop-grid"),contractsModal:document.getElementById("contracts-modal"),contractsGrid:document.getElementById("contracts-grid"),achievementsModal:document.getElementById("achievements-modal"),achievementsGrid:document.getElementById("achievements-grid"),rankSummarySub:document.getElementById("rank-summary-sub"),settingsModal:document.getElementById("settings-modal"),settingVolume:document.getElementById("setting-volume"),settingTheme:document.getElementById("setting-theme"),settingQuality:document.getElementById("setting-quality")});l(this,"loop",()=>{requestAnimationFrame(this.loop);const e=Math.min(.05,this.clock.getDelta());if(this.elapsed+=e,this.workshop.updateEnvironment(e,this.elapsed),this.currentRelic&&this.relicDropAnim>0){this.relicDropAnim=Math.max(0,this.relicDropAnim-e*2.1);const L=1-this.relicDropAnim,U=Math.pow(1-L,3)*.95;!this.landedDust&&L>.55&&(this.landedDust=!0,this.particles.spawnDustRing(new S(0,0,0),this.currentRelic.radius*.7),this.foley.playLandingThud(),this.camShake=Math.max(this.camShake,.035));const A=Math.sin(L*Math.PI*2.5)*Math.pow(1-L,2)*.06;this.currentRelic.group.position.y=this.relicBaseY+U,this.currentRelic.group.scale.set(1+A,1-A*1.4,1+A),this.workshop.setRelicShadow(this.currentRelic.radius*(1+U*.25),.22+(1-U)*.56)}else this.currentRelic&&this.currentRelic.group.scale.y!==1&&(this.currentRelic.group.position.y=this.relicBaseY,this.currentRelic.group.scale.set(1,1,1),this.workshop.setRelicShadow(this.currentRelic.radius,.78));let s=this.btnRotDir;(this.keysDown.has("KeyA")||this.keysDown.has("ArrowLeft"))&&(s-=1),(this.keysDown.has("KeyD")||this.keysDown.has("ArrowRight"))&&(s+=1),s!==0&&(this.hasRotatedOnce=!0);const t=this.started?this.showroomActive?.42:this.celebrating&&!this.beforeAfterActive?.85:s!==0?s*2.15:this.autoSpin?.55:0:.28;this.turntableTargetVel+=(t-this.turntableTargetVel)*Math.min(1,e*10),this.turntableAngle+=this.turntableTargetVel*e,this.workshop.turntableGroup.rotation.y=this.turntableAngle,this.camShake>0&&(this.camShake=Math.max(0,this.camShake-e*.22));const i=Dt[this.camPresetIdx],a=this.currentRelic?.radius??1.1,o=this.currentRelic?.centerY??.9,n=this.isSpraying&&this.started&&!this.paused?.965:1,c=this.camera.aspect,u=c<.88?Math.min(1.56,.96/Math.max(.45,c)):1,h=window.innerHeight<=520&&c>=1.1?1.08:1,d=(a*2.48+1.1)*i.distanceMult*this.camDistanceScale*n*u*h,v=this.started&&!this.isTouchInput?this.pointerNDC.x*.14:0,m=(Math.random()-.5)*this.camShake,w=(Math.random()-.5)*this.camShake,y=new S(v+m,o+Math.sin(i.elevation)*d+w,Math.cos(i.elevation)*d),C=c<.88?-.02:-.04,T=new S(0,o+C,0);if(this.currentCamPos.lerp(y,Math.min(1,e*6)),this.currentLookAt.lerp(T,Math.min(1,e*6)),this.camera.position.copy(this.currentCamPos),this.camera.lookAt(this.currentLookAt),this.started&&!this.paused&&!this.contractComplete){if(this.contractElapsed+=e,this.rushMode&&this.rushTimeLeft>0){this.rushTimeLeft=Math.max(0,this.rushTimeLeft-e);const L=Math.floor(this.rushTimeLeft/60),U=Math.floor(this.rushTimeLeft%60);this.el.rushTime.textContent=`${String(L).padStart(2,"0")}:${String(U).padStart(2,"0")}`}this.surgeTimeLeft>0&&(this.surgeTimeLeft=Math.max(0,this.surgeTimeLeft-e),this.el.surgeTimeLeft.textContent=`${Math.ceil(this.surgeTimeLeft)}s`,this.surgeTimeLeft<=0&&this.updateBoostVisibility())}this.radarTimer>0&&(this.radarTimer=Math.max(0,this.radarTimer-e),this.radarTimer<=0&&this.el.btnRadar.classList.remove("pulsing"));const b=this.getOverallCleanProgress(),k=this.started&&!this.contractComplete&&b>=.8?.58:0,D=Math.max(Math.min(1,this.radarTimer*.85),k);if(this.currentRelic?.animatedPivot){const L=this.currentRelicDef.specialAnim;if(L==="vaultDoor"){const U=this.contractComplete||this.showroomActive?1:0;this.vaultOpenProgress+=(U-this.vaultOpenProgress)*Math.min(1,e*2.2),this.currentRelic.animatedPivot.rotation.y=-this.vaultOpenProgress*1.15}else L==="pendulum"?this.currentRelic.animatedPivot.rotation.z=Math.sin(this.elapsed*3.1)*.22:L==="propeller"&&(this.contractComplete||this.showroomActive)&&(this.currentRelic.animatedPivot.rotation.z+=e*.9)}this.currentRelic?.crusts.update(e);let B=!1,G=null,F=null;const E=this.gameMode!=="eco"||this.ecoWaterLeft>0||this.activeTool==="laser"||this.activeTool==="polish";if(this.started&&!this.paused&&!this.contractComplete){this.raycaster.setFromCamera(this.pointerNDC,this.camera);const L=this.relicParts.map(A=>A.mesh),U=this.raycaster.intersectObjects(L,!1);if(U.length>0&&U[0].uv){const A=U[0];this.aimWorldPoint.copy(A.point),F=A.face?A.face.normal.clone().transformDirection(A.object.matrixWorld).normalize():new S(0,1,0);const W=A.object.userData.cleanablePart;if(this.isSpraying&&W&&E){if(B=!0,this.activeTool!=="polish"&&this.activeTool!=="laser"&&(this.dripTimer=2.4,this.dripPoint.copy(A.point)),G=W.surfaceType,this.gameMode==="eco"&&this.activeTool!=="polish"&&this.activeTool!=="laser"){const q=this.activeTool==="foam"||this.activeTool==="stripper"?3.2:this.nozzleFan==="pinpoint"?4:this.nozzleFan==="wide"?7.8:5.5;this.ecoWaterLeft=Math.max(0,this.ecoWaterLeft-e*q),this.ecoWaterLeft<=0&&this.showToast("ECO TANK EMPTY!","Switch to Thermal Laser (5) or Polisher, or click Free Surge to finish!")}if(this.currentRelic&&this.currentRelic.crusts.attachedCount>0){const q=this.currentRelic.crusts.applySprayAtWorldPoint(A.point,this.activeTool,this.nozzleFan,e,this.save.getPumpPowerMultiplier(),this.surgeTimeLeft>0);for(const te of q)this.save.state.crustsBrokenTotal+=1,this.awardCoins(8),this.foley.playCrustShatter(),this.camShake=Math.max(this.camShake,.03),this.particles.spawnBurst(te,F,"rust",6),this.spawnFloatingText(te,"💥 Crust +$8",!0)}const O=W.applyTool(A.uv,this.activeTool,e,this.save.getNozzleRadiusMultiplier(),this.save.getPumpPowerMultiplier(),this.save.getFoamPowerMultiplier(),this.surgeTimeLeft>0,this.nozzleFan);if(U.length>1&&U[1].uv&&U[1].distance-A.distance<.55){const q=U[1].object.userData.cleanablePart;q&&!q.cleaned&&q.applyTool(U[1].uv,this.activeTool,e*.55,this.save.getNozzleRadiusMultiplier(),this.save.getPumpPowerMultiplier(),this.save.getFoamPowerMultiplier(),this.surgeTimeLeft>0,this.nozzleFan).justCleaned&&this.onPartJustCleaned(q,U[1].point)}this.particleAccum+=e*(this.activeTool==="turbo"?120:88);const _=Math.floor(this.particleAccum);if(_>0){if(this.particleAccum-=_,this.activeTool==="foam"||this.activeTool==="stripper")this.particles.spawnBurst(A.point,F,"foam",Math.min(4,_)),this.activeTool==="stripper"&&O.dirtRemoved>.02&&this.particles.spawnBurst(A.point,F,"paint",2);else if(this.activeTool==="laser")this.particles.spawnBurst(A.point,F,"ember",Math.min(4,_)),O.dirtRemoved>.02&&(this.comboCharge=Math.min(100,this.comboCharge+O.dirtRemoved*1.9));else if(this.activeTool==="polish")O.polishedAmt>.002&&this.particles.spawnBurst(A.point,F,"sparkle",1);else if(this.particles.spawnBurst(A.point,F,"water",Math.min(4,_)),Math.random()<.55&&this.particles.spawnBurst(A.point,F,"mist",1),O.dirtRemoved>.025){this.comboCharge=Math.min(100,this.comboCharge+O.dirtRemoved*1.8);const q=W.grimeType==="paint"?"paint":O.rustHit||this.activeTool==="turbo"?"rust":"mud";this.particles.spawnBurst(A.point,F,q,2),this.cleanGlintAccum+=O.dirtRemoved,this.cleanGlintAccum>18&&(this.cleanGlintAccum=0,this.particles.spawnBurst(A.point,F,"sparkle",1))}}O.rustHit&&!this.rustHintShown&&this.save.state.unlockedTools.foam&&(this.rustHintShown=!0,this.showToast("STUBBORN GRIME DETECTED!",W.grimeType==="paint"||W.grimeType==="grease"?"Use Stripper Gel (3) or 0° Pinpoint (F) to strip tough paint & oil!":"Switch to Active Foam (2) or 0° Pinpoint (F) to dissolve heavy crust!")),O.justCleaned&&this.onPartJustCleaned(W,A.point)}}else this.raycaster.ray.at(d*.85,this.aimWorldPoint)}else this.aimWorldPoint.set(0,o,0);const R=this.started&&!this.paused&&!this.contractComplete&&this.isSpraying&&E;if(!R&&this.dripTimer>0&&(this.dripTimer-=e,Math.random()<e*8*Math.min(1,this.dripTimer)&&(this.dripTmp.set(this.dripPoint.x+(Math.random()-.5)*.3,this.dripPoint.y-.04-Math.random()*.12,this.dripPoint.z+(Math.random()-.5)*.3),this.particles.spawnBurst(this.dripTmp,this.dripDown,"drip",1),Math.random()<.35&&this.foley.playWaterDrip())),this.started&&!this.paused&&!this.contractComplete){this.comboCharge=Math.max(0,this.comboCharge-e*(R?5.5:14));const L=this.comboCharge>=85?3:this.comboCharge>=60?2.5:this.comboCharge>=36?2:this.comboCharge>=16?1.5:1;L!==this.comboMultiplier&&(L>=3&&this.comboMultiplier<3&&(this.save.state.combo3Count+=1,this.save.evaluateAchievements()),this.comboMultiplier=L,L>1?(this.el.comboPill.textContent=`COMBO x${L.toFixed(1)}`,this.el.comboPill.classList.remove("hidden")):this.el.comboPill.classList.add("hidden"));const U=Math.floor(b*10);if(U>this.lastMilestoneStep&&U<10){this.lastMilestoneStep=U;const A=Math.max(4,Math.round(this.currentRelicDef.basePayout*.045*this.comboMultiplier*this.save.getPayoutMultiplier()));this.awardCoins(A),this.foley.playCoinTick(),this.spawnFloatingText(this.aimWorldPoint,this.comboMultiplier>1?`+$${A} (${this.comboMultiplier.toFixed(1)}x!)`:`+$${A}`,!0)}}this.foley.updateSpray(R,this.activeTool,B,G,this.surgeTimeLeft>0);let I=this.relicParts.length>0;for(const L of this.relicParts)L.update(e,this.elapsed,D),L.cleaned||(I=!1);I&&this.started&&!this.contractComplete&&this.onRelicCompleted(),this.workshop.nozzleGroup.visible=this.started&&!this.celebrating&&!this.showroomActive;const V=this.workshop.updateNozzle(this.camera,this.aimWorldPoint,R,this.activeTool,e,this.elapsed,this.surgeTimeLeft>0);this.sprayVFX.update(R,V,this.aimWorldPoint,B?F:null,this.activeTool,this.elapsed,this.save.getNozzleRadiusMultiplier(),this.surgeTimeLeft>0,this.nozzleFan),this.particles.update(e),this.hudSyncAccum+=e,this.hudSyncAccum>=.065&&(this.hudSyncAccum=0,this.started&&!this.contractComplete&&(this.syncHudProgress(!1),this.updateOnboardingBanner())),this.composer.render()});this.canvas=e,this.renderer=new vs({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=ws,this.renderer.toneMapping=Ft,this.renderer.toneMappingExposure=.95,this.camera=new ys(44,window.innerWidth/window.innerHeight,.1,60),this.camera.position.copy(this.currentCamPos),Us(this.renderer),this.workshop=new Si(this.renderer),this.sprayVFX=new hi,this.particles=new zs,this.workshop.scene.add(this.sprayVFX.group),this.workshop.scene.add(this.particles.points);const s=Math.min(window.devicePixelRatio||1,2);this.renderer.setPixelRatio(s);const t=new Pe(Math.max(1,Math.floor(window.innerWidth*s)),Math.max(1,Math.floor(window.innerHeight*s)),{type:Ge,samples:4});this.composer=new Ss(this.renderer,t),this.composer.setPixelRatio(s),this.composer.setSize(window.innerWidth,window.innerHeight),this.composer.addPass(new Ps(this.workshop.scene,this.camera)),this.bloomPass=new Ae(new ee(window.innerWidth,window.innerHeight),.28,.35,1.2),this.composer.addPass(this.bloomPass),this.composer.addPass(new ks),this.finishPass=new at({uniforms:{tDiffuse:{value:null},uVignette:{value:.24}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform sampler2D tDiffuse;
        uniform float uVignette;
        varying vec2 vUv;
        void main() {
          vec4 tex = texture2D(tDiffuse, vUv);
          vec2 d = (vUv - 0.5) * vec2(1.18, 1.05);
          float vig = 1.0 - smoothstep(0.32, 0.92, dot(d, d)) * uVignette;
          // Gentle S-curve micro-contrast so brass & dark mud pop richly
          vec3 col = tex.rgb * vig;
          col = mix(col, col * col * (3.0 - 2.0 * col), 0.14);
          gl_FragColor = vec4(col, tex.a);
        }
      `}),this.composer.addPass(this.finishPass),this.fxaaPass=new at(As),this.fxaaPass.uniforms.resolution.value.set(1/Math.max(1,window.innerWidth*s),1/Math.max(1,window.innerHeight*s)),this.composer.addPass(this.fxaaPass),N.bindAudioLifecycle(()=>{this.foley.setAdMuted(!0),this.isSpraying=!1},()=>{this.foley.setAdMuted(!1)}),N.bindPortalMuteHandler(i=>{this.foley.setPortalMuted(i)}),ue.bindPauseResume(()=>{this.foley.setAdMuted(!0),this.isSpraying=!1},()=>{this.foley.setAdMuted(!1)}),ue.bindAudioControls(()=>this.foley.setAdMuted(!0),()=>this.foley.setAdMuted(!1)),this.applySavedSettings(),this.syncVisualUpgrades(),this.loadRelic(this.save.state.currentRelicIndex,"career"),this.bindEvents(),(this.save.state.contractsCompleted>0||this.save.state.coins>0)&&(this.el.btnPlayLabel.textContent="CONTINUE WORKSHOP"),this.clock.start(),this.loop()}showTitle(){this.el.titleScreen.classList.remove("hidden")}applySavedSettings(){const e=this.save.state.settings;this.foley.setVolume(e.volume),this.foley.setUserMuted(e.muted),this.workshop.setTheme(e.theme),this.workshop.setQuality(e.quality,this.renderer),this.useBloom=e.quality==="high",this.bloomPass.enabled=this.useBloom;const s=Math.min(window.devicePixelRatio||1,this.useBloom?2:1.35);this.composer.setPixelRatio(s),this.composer.setSize(window.innerWidth,window.innerHeight),this.fxaaPass.uniforms.resolution.value.set(1/Math.max(1,window.innerWidth*s),1/Math.max(1,window.innerHeight*s)),document.body.classList.toggle("theme-dusk",e.theme!=="light"),this.el.settingVolume.value=String(Math.round(e.volume*100)),this.el.settingTheme.value=e.theme,this.el.settingQuality.value=e.quality,this.syncMuteIcons()}syncVisualUpgrades(){this.workshop.setNozzleVisualTier(this.save.getNozzleVisualTier()),this.workshop.setTurntableLed((this.save.state.upgrades.ledTurntable??0)>0),this.el.rankPill.textContent=this.save.getRank().title}cycleNozzleFan(){const e=["standard","wide","pinpoint"],s=e[(e.indexOf(this.nozzleFan)+1)%e.length];this.nozzleFan=s,this.el.btnFanAngle.textContent=s==="wide"?"40°":s==="pinpoint"?"0°":"25°",this.el.btnFanAngle.classList.toggle("wide",s==="wide"),this.el.btnFanAngle.classList.toggle("pinpoint",s==="pinpoint"),this.el.reticle.setAttribute("data-fan",s),this.foley.playClick()}syncMuteIcons(){const e=this.save.state.settings.muted;this.el.iconSoundOn.classList.toggle("hidden",e),this.el.iconSoundOff.classList.toggle("hidden",!e)}loadRelic(e,s="career",t){const i=Math.max(0,Math.min(re.length-1,e)),a=t??re[i];if(this.currentRelicDef=a,this.gameMode=s,s!=="zen"&&(this.save.state.currentRelicIndex=i),i>=1&&!this.save.state.unlockedTools.foam&&this.save.unlockTool("foam"),this.currentRelic){this.workshop.turntableGroup.remove(this.currentRelic.group),this.currentRelic.crusts.dispose();for(const c of this.currentRelic.parts)c.dispose();this.currentRelic=null}const o=kt(a);this.currentRelic=o,this.relicParts=o.parts,this.relicBaseY=o.group.position.y,this.relicDropAnim=1,this.landedDust=!1,this.vaultOpenProgress=0,this.beforeAfterActive=!1,this.el.beforeAfterOverlay.classList.add("hidden"),this.workshop.turntableGroup.add(o.group),this.workshop.setRelicShadow(o.radius,.25),this.turntableAngle=Math.PI*.72,this.workshop.turntableGroup.rotation.y=this.turntableAngle,this.contractComplete=!1,this.celebrating=!1,this.contractElapsed=0,this.rushMode=s==="rush",this.rushTimeLeft=a.rushTimeSec,this.ecoWaterMax=Math.round(a.ecoWaterBudget*this.save.getWaterTankMultiplier()),this.ecoWaterLeft=this.ecoWaterMax,this.radarTimer=0,this.rustHintShown=!1,this.isSpraying=!1,this.comboCharge=0,this.comboMultiplier=1,this.lastMilestoneStep=0,this.inspectingMasterpiece=!1,this.el.inspectBar.classList.add("hidden"),this.el.comboPill.classList.add("hidden"),this.save.state.unlockedTools[this.activeTool]||this.selectTool("water",!1);const n=s==="rush"?" (RUSH)":s==="eco"?" (ECO)":s==="zen"?" (ZEN)":"";this.el.tierBadge.textContent=s==="zen"?"ZEN":`TIER ${a.tier}`,this.el.relicName.textContent=`${a.name}${n}`,this.el.cleanLabel.textContent=window.innerWidth<=860?`${a.name.toUpperCase()}${n}`:"RESTORATION",this.el.rushTimer.classList.toggle("hidden",s!=="rush"),this.el.ecoTank.classList.toggle("hidden",s!=="eco"),this.el.ecoTank.classList.remove("low"),this.el.ecoPct.textContent="100%",this.el.crustCounter.classList.toggle("hidden",o.crusts.totalCount===0),this.el.crustLeft.textContent=String(o.crusts.attachedCount),this.el.partsDots.innerHTML=this.relicParts.map(c=>`<span class="part-dot" data-part="${c.id}"></span>`).join(""),this.el.partsList.innerHTML=this.relicParts.map(c=>`
      <div class="part-row" data-part-row="${c.id}">
        <div class="part-row-head">
          <span>${c.name}</span>
          <span class="part-row-pct">0%</span>
        </div>
        <div class="part-mini-bar">
          <div class="part-mini-fill" style="width: 0%"></div>
        </div>
      </div>`).join(""),this.updateBoostVisibility(),this.syncToolDock(),this.syncVisualUpgrades(),this.syncHudProgress(!0),this.updateOnboardingBanner(),this.save.save()}startWorkshop(){this.started||(this.foley.unlock(),this.foley.playClick(),this.started=!0,this.el.titleScreen.classList.add("hidden"),this.el.hud.classList.remove("hidden"),this.isTouchInput||this.el.reticle.classList.remove("hidden"),N.gameplayStart(),ue.gameStart(),this.updateOnboardingBanner())}selectTool(e,s=!0){if(!this.save.state.unlockedTools[e]){this.openShop();return}this.activeTool=e,this.el.reticle.setAttribute("data-tool",e),this.syncToolDock(),s&&this.foley.playClick()}syncToolDock(){document.querySelectorAll(".tool-btn").forEach(s=>{const t=s.dataset.tool,i=this.save.state.unlockedTools[t];s.classList.toggle("active",t===this.activeTool),s.classList.toggle("locked",!i);const a=s.querySelector(".tool-lock");a&&a.classList.toggle("hidden",i)})}updateBoostVisibility(){const e=this.started&&!this.contractComplete&&this.surgeTimeLeft<=0&&(this.currentRelicDef.rustIntensity>0||this.rushMode);this.el.btnTurboBoost.classList.toggle("hidden",!e),this.el.surgeActivePill.classList.toggle("hidden",this.surgeTimeLeft<=0)}updateOnboardingBanner(){if(!this.started||this.contractComplete){this.el.onboardingToast.classList.add("hidden");return}const e=this.getOverallCleanProgress();if(!this.save.state.onboardingDone&&this.currentRelicDef.index===0){if(e<.08){this.onboardStep=1,this.showToast("HOLD & DRAG TO WASH","Blast mud off the Harbor Brass Lantern to reveal gleaming brass underneath.");return}if(!this.hasRotatedOnce&&e<.72){this.onboardStep=2,this.showToast("ROTATE THE TURNTABLE","Right-drag, press A / D, or tap ◀ ▶ below to wash the back side.");return}if(e>=.8&&e<.99&&this.radarTimer<=0){this.onboardStep=3,this.showToast("PRESS Q FOR DIRT RADAR","Highlight any hidden specks glowing in gold so you finish effortlessly!");return}}if(this.currentRelicDef.recommendedToolHint&&!this.rustHintShown&&e<.16){this.showToast("WORKSHOP TIP",this.currentRelicDef.recommendedToolHint);return}this.el.onboardingToast.classList.add("hidden")}showToast(e,s){this.el.onboardingTitle.textContent=e,this.el.onboardingDesc.textContent=s,this.el.onboardingToast.classList.remove("hidden")}getOverallCleanProgress(){if(this.relicParts.length===0)return 0;let e=0;for(const s of this.relicParts)e+=s.cleanProgress;return e/this.relicParts.length}getOverallPolishProgress(){if(this.relicParts.length===0)return 0;let e=0;for(const s of this.relicParts)e+=s.polishProgress;return e/this.relicParts.length}spawnFloatingText(e,s,t=!1){const i=e.clone().project(this.camera),a=(i.x*.5+.5)*window.innerWidth,o=(-i.y*.5+.5)*window.innerHeight,n=document.createElement("div");n.className=t?"float-pop bonus":"float-pop",n.textContent=s,n.style.left=`${Math.max(80,Math.min(window.innerWidth-80,a))}px`,n.style.top=`${Math.max(90,Math.min(window.innerHeight-100,o))}px`,this.el.floating.appendChild(n),setTimeout(()=>n.remove(),1280)}triggerRadar(){this.radarTimer=4.2,this.foley.playRadarPulse(),this.el.btnRadar.classList.add("pulsing"),this.onboardStep===3&&(this.save.state.onboardingDone=!0,this.save.save()),this.updateOnboardingBanner()}awardCoins(e){e<=0||(this.save.state.coins+=e,this.save.state.totalEarned+=e,this.el.coins.textContent=String(this.save.state.coins),this.el.coinPill.classList.remove("coin-bump"),this.el.coinPill.offsetWidth,this.el.coinPill.classList.add("coin-bump"))}onPartJustCleaned(e,s){const t=Math.round(this.currentRelicDef.basePayout*.14*this.save.getPayoutMultiplier()*(1+(this.comboMultiplier-1)*.35));this.save.state.partsCleanedTotal+=1,this.awardCoins(t),this.gameMode==="eco"&&(this.ecoWaterLeft=Math.min(this.ecoWaterMax,this.ecoWaterLeft+this.ecoWaterMax*.24));const i=this.save.evaluateAchievements();for(const n of i)this.spawnFloatingText(new S(0,1.55,0),`🏆 ${n.title} Unlocked!`,!0);this.save.save(),this.camShake=.045,this.foley.playPartCleanPop();const a=new ht().setFromObject(e.mesh),o=new S;a.getCenter(o),this.particles.spawnCelebrationRing(o,.58,34),this.spawnFloatingText(s,`✨ ${e.name} Clean! +$${t}`),this.syncHudProgress(!0)}onRelicCompleted(){if(this.contractComplete)return;this.contractComplete=!0,this.celebrating=!0,this.isSpraying=!1,this.doubleClaimed=!1,this.save.state.onboardingDone=!0,this.currentRelic?.crusts.shatterAll(),this.camShake=.07,this.foley.updateSpray(!1,this.activeTool,!1,null,!1),this.foley.playContractComplete(),N.gameplayStop(),N.happytime(),ue.happyMoment("contract_complete"),this.currentRelic&&this.particles.spawnCelebrationRing(new S(0,this.currentRelic.centerY,0),this.currentRelic.radius*1.2,90);const e=this.gameMode==="rush"&&this.rushTimeLeft>0,s=this.gameMode==="eco"&&this.ecoWaterLeft>0,t=this.gameMode==="zen",i=this.getOverallPolishProgress(),a=Math.max(0,1-this.contractElapsed/(this.currentRelicDef.rushTimeSec*1.45)),o=this.contractElapsed<=this.currentRelicDef.rushTimeSec*1.15||i>.35?3:2,n=Math.round(this.currentRelicDef.basePayout*this.save.getPayoutMultiplier()),c=e?.95:s?1.15:t?.35:0,u=Math.round(n*(a*.25+i*.35+c)),h=n+u;this.lastPayoutTotal=h,this.save.state.coins+=h,this.save.state.totalEarned+=h,this.save.state.contractsCompleted+=1,e&&(this.save.state.rushClearedTotal+=1),s&&(this.save.state.ecoClearedTotal+=1),t&&(this.save.state.zenClearedTotal+=1);const d=this.save.state.records[this.currentRelicDef.id],v=e?this.rushTimeLeft>=this.currentRelicDef.rushTimeSec*.4?"gold":this.rushTimeLeft>=this.currentRelicDef.rushTimeSec*.18?"silver":"bronze":d?.rushMedal;this.save.state.records[this.currentRelicDef.id]={completed:!0,stars:Math.max(d?.stars??0,o),bestTimeSec:d?Math.min(d.bestTimeSec,this.contractElapsed):this.contractElapsed,rushCleared:!!(d?.rushCleared||e),rushMedal:v,ecoCleared:!!(d?.ecoCleared||s),finishCoat:d?.finishCoat??"original"},this.save.evaluateAchievements(),this.save.save(),this.syncVisualUpgrades(),this.el.onboardingToast.classList.add("hidden"),this.updateBoostVisibility(),setTimeout(()=>{if(!this.contractComplete)return;this.el.completeTitle.textContent=this.currentRelicDef.name,this.el.completeStars.textContent="★".repeat(o)+"☆".repeat(3-o),this.el.completeFlavor.textContent=e?`Rush Order cleared (${(v??"gold").toUpperCase()} MEDAL)! Collectors paid top dollar.`:s?"Eco-Water Precision Mastery! Minimal water used for a 2.2x efficiency payout.":t?"Zen Vault Order complete! Ready for another endless restoration.":this.currentRelicDef.flavor,this.el.payoutBase.textContent=`+$${n}`,this.el.payoutBonus.textContent=`+$${u}`,this.el.payoutTotal.textContent=`+$${h}`,this.el.doublePayoutAmount.textContent=`+$${h}`,this.el.btnDoublePayout.classList.remove("hidden"),this.renderFinishPicker();const m=this.currentRelicDef.index<re.length-1;this.el.btnNextRelic.textContent=this.gameMode==="zen"?"NEXT ZEN ENDLESS ORDER →":m?`NEXT: ${re[this.currentRelicDef.index+1].name.toUpperCase()} →`:"OPEN 25-RELIC VAULT →",this.el.completeModal.classList.remove("hidden"),this.syncHudProgress(!0)},1050)}renderFinishPicker(){const e=(this.save.state.upgrades.finishesUnlock??0)>0,s=this.save.state.records[this.currentRelicDef.id]?.finishCoat??"original";this.el.finishPickerRow.innerHTML=rt.map(t=>{const i=t.id!=="original"&&!e;return`<button class="finish-chip ${t.id===s?"active":""} ${i?"locked":""}" data-coat="${t.id}" title="${i?"Unlock Collector Finishes in Upgrades!":`${t.name} (+${t.bonusPct}% Showroom Value)`}">
        <span class="finish-swatch" style="background:${t.swatch}"></span>
        <span>${i?"🔒 ":""}${t.name.split(" ")[0]}</span>
      </button>`}).join(""),this.el.finishPickerRow.querySelectorAll("[data-coat]").forEach(t=>{t.addEventListener("click",()=>{const i=t.dataset.coat;if(i!=="original"&&(this.save.state.upgrades.finishesUnlock??0)<=0){this.openShop();return}for(const o of this.relicParts)o.applyFinishCoat(i);const a=this.save.state.records[this.currentRelicDef.id];a&&(a.finishCoat!==i&&i!=="original"&&(this.save.state.finishesAppliedTotal+=1,this.save.evaluateAchievements()),a.finishCoat=i,this.save.save()),this.foley.playPartCleanPop(),this.renderFinishPicker()})})}enterBeforeAfter(){this.foley.playClick(),this.beforeAfterActive=!0,this.beforeAfterSplit=.5,this.el.completeModal.classList.add("hidden"),this.el.beforeAfterOverlay.classList.remove("hidden"),this.applyBeforeAfterSplit(.5)}applyBeforeAfterSplit(e){this.beforeAfterSplit=Math.max(.05,Math.min(.95,e)),this.el.baDivider.style.left=`${(this.beforeAfterSplit*100).toFixed(2)}%`;const s=window.innerWidth*this.renderer.getPixelRatio();for(const t of this.relicParts)t.setPreviewSplit(this.beforeAfterSplit,s)}exitBeforeAfter(){this.foley.playClick(),this.beforeAfterActive=!1,this.el.beforeAfterOverlay.classList.add("hidden");for(const e of this.relicParts)e.setPreviewSplit(0,window.innerWidth);this.el.completeModal.classList.remove("hidden")}openShowroom(){const e=this.save.getCompletedUniqueRelics();if(e.length===0){this.showToast("MUSEUM SHOWROOM","Restore your first relic to display it in your 3D Museum Showroom!");return}this.foley.playClick(),this.paused=!0,this.isSpraying=!1,this.showroomActive=!0,this.showroomList=e,this.showroomIdx=Math.max(0,e.findIndex(s=>s.id===this.currentRelicDef.id)),N.gameplayStop(),this.el.hud.classList.add("hidden"),this.el.reticle.classList.add("hidden"),this.el.showroomOverlay.classList.remove("hidden"),this.workshop.setTheme("museum"),this.workshop.setTurntableLed(!0),this.loadShowroomRelic(this.showroomIdx)}loadShowroomRelic(e){const s=this.showroomList[e];if(!s)return;if(this.currentRelic){this.workshop.turntableGroup.remove(this.currentRelic.group),this.currentRelic.crusts.dispose();for(const u of this.currentRelic.parts)u.dispose();this.currentRelic=null}const t=kt(s);t.crusts.shatterAll();const i=this.save.state.records[s.id],a=i?.finishCoat??"original";for(const u of t.parts)u.snapClean(),a!=="original"&&u.applyFinishCoat(a);this.currentRelic=t,this.relicParts=t.parts,this.relicBaseY=t.group.position.y,this.relicDropAnim=.6,this.workshop.turntableGroup.add(t.group),this.workshop.setRelicShadow(t.radius,.75);const{totalValue:o,curatorBonusPct:n}=this.save.getMuseumValuation(),c=rt.find(u=>u.id===a)?.name??"Original Craft";this.el.showroomCount.textContent=`${this.showroomList.length} / ${re.length}`,this.el.showroomValue.textContent=`$${o.toLocaleString()}`,this.el.showroomBonus.textContent=`+${n}% Payout`,this.el.showroomRelicName.textContent=s.name,this.el.showroomRelicSub.textContent=`${s.tierLabel} • ${"★".repeat(i?.stars??3)} • ${c}`}exitShowroom(){this.foley.playClick(),this.showroomActive=!1,this.paused=!1,this.el.showroomOverlay.classList.add("hidden"),this.el.hud.classList.remove("hidden"),this.isTouchInput||this.el.reticle.classList.remove("hidden"),this.applySavedSettings(),this.syncVisualUpgrades(),this.loadRelic(this.save.state.currentRelicIndex,"career"),N.gameplayStart()}openAchievements(){this.foley.playClick(),this.paused=!0,this.isSpraying=!1,N.gameplayStop(),this.renderAchievements(),this.el.achievementsModal.classList.remove("hidden")}renderAchievements(){const e=this.save.getRank(),{curatorBonusPct:s}=this.save.getMuseumValuation();this.el.rankSummarySub.textContent=`Rank: ${e.title} (+${e.bonusPct}% Rank Bonus • +${s}% Museum Bonus)`,this.el.achievementsGrid.innerHTML=Oe.map(t=>{const i=Math.min(t.target,this.save.getAchievementProgress(t)),a=this.save.state.achievements[t.id]??{unlocked:!1,claimed:!1},o=Math.round(i/t.target*100);return`
        <div class="shop-item">
          <div>
            <div class="shop-item-head">
              <div class="shop-item-icon">${a.claimed?"✅":a.unlocked?"🏆":"🎯"}</div>
              <div>
                <div class="shop-item-title">${t.title}</div>
                <div class="shop-item-lvl">${i} / ${t.target} (${o}%)</div>
              </div>
            </div>
            <p class="shop-item-desc" style="margin-top:6px">${t.description}</p>
          </div>
          <button class="shop-buy-btn ${a.claimed?"maxed":""}" data-claim-ach="${t.id}" ${a.unlocked&&!a.claimed?"":"disabled"}>
            ${a.claimed?"✓ CLAIMED":a.unlocked?`CLAIM +$${t.rewardCoins}`:`REWARD • $${t.rewardCoins}`}
          </button>
        </div>`}).join(""),this.el.achievementsGrid.querySelectorAll("[data-claim-ach]").forEach(t=>{t.addEventListener("click",()=>{this.save.claimAchievement(t.dataset.claimAch)>0&&(this.foley.playPartCleanPop(),this.renderAchievements(),this.syncHudProgress(!0))})})}syncHudProgress(e=!1){const s=this.getOverallCleanProgress()*100;if(this.el.cleanPct.textContent=`${s.toFixed(1)}%`,this.el.progressFill.style.width=`${Math.min(100,s)}%`,this.el.coins.textContent=String(this.save.state.coins),this.el.shopNotifDot.classList.toggle("hidden",!this.save.canAffordAnyUpgrade()),this.el.achNotifDot.classList.toggle("hidden",!this.save.hasClaimableAchievement()),this.currentRelic&&this.currentRelic.crusts.totalCount>0&&(this.el.crustLeft.textContent=String(this.currentRelic.crusts.attachedCount)),this.gameMode==="eco"){const t=Math.max(0,Math.round(this.ecoWaterLeft/Math.max(1,this.ecoWaterMax)*100));this.el.ecoPct.textContent=`${t}%`,this.el.ecoTank.classList.toggle("low",t<=20)}for(const t of this.relicParts){const i=this.el.partsDots.querySelector(`[data-part="${t.id}"]`);i&&i.classList.toggle("done",t.cleaned);const a=this.el.partsList.querySelector(`[data-part-row="${t.id}"]`);if(a){a.classList.toggle("done",t.cleaned);const o=a.querySelector(".part-row-pct"),n=a.querySelector(".part-mini-fill"),c=Math.round(t.cleanProgress*100);o&&(o.textContent=t.cleaned?"✓":`${c}%`),n&&(n.style.width=`${c}%`)}}e&&(this.el.shopCoins.textContent=String(this.save.state.coins))}openShop(){this.foley.playClick(),this.paused=!0,this.isSpraying=!1,N.gameplayStop(),this.renderShop(),this.el.shopModal.classList.remove("hidden")}renderShop(){this.el.shopCoins.textContent=String(this.save.state.coins),this.el.shopGrid.innerHTML=Fe.map(e=>{const s=this.save.state.upgrades[e.id]??0,t=s>=e.maxLevel,i=this.save.getUpgradeCost(e.id),a=!t&&this.save.state.coins>=i,o=e.maxLevel===1?t?"UNLOCKED":"TOOL UNLOCK":`LVL ${s} / ${e.maxLevel}`;return`
        <div class="shop-item">
          <div>
            <div class="shop-item-head">
              <div class="shop-item-icon">${e.icon}</div>
              <div>
                <div class="shop-item-title">${e.name}</div>
                <div class="shop-item-lvl">${o}</div>
              </div>
            </div>
            <p class="shop-item-desc" style="margin-top:8px">${e.description}</p>
          </div>
          <button class="shop-buy-btn ${t?"maxed":""}" data-buy="${e.id}" ${a?"":"disabled"}>
            ${t?"✓ MAXED OUT":`UPGRADE • $${i}`}
          </button>
        </div>`}).join(""),this.el.shopGrid.querySelectorAll("[data-buy]").forEach(e=>{e.addEventListener("click",()=>{const s=e.dataset.buy;this.save.buyUpgrade(s)&&(this.foley.playPartCleanPop(),this.renderShop(),this.syncToolDock(),this.syncVisualUpgrades(),this.syncHudProgress(!0))})})}openContracts(){this.foley.playClick(),this.paused=!0,this.isSpraying=!1,N.gameplayStop(),this.renderContracts(),this.el.contractsModal.classList.remove("hidden")}renderContracts(){const e=this.activeTierFilter==="all"?re:re.filter(s=>String(s.tier)===this.activeTierFilter);this.el.contractsGrid.innerHTML=e.map(s=>{const t=this.save.isRelicUnlocked(s.index),i=this.save.state.records[s.id],a=s.index===this.currentRelicDef.index&&this.gameMode!=="zen",o=i?.rushMedal?` • ${i.rushMedal.toUpperCase()}`:"",n=i?"★".repeat(i.stars)+"☆".repeat(3-i.stars)+o:t?"NEW":"LOCKED";return`
        <div class="contract-card ${a?"active-relic":""} ${t?"":"locked"}">
          <div>
            <div class="contract-top">
              <span>${s.tierLabel}</span>
              <span>${n}</span>
            </div>
            <div class="contract-name">${s.name}</div>
            <div class="contract-sub">${s.subtitle} • Base $${s.basePayout}${s.crustCount?" • 3D Crust":""}</div>
          </div>
          <div class="contract-actions">
            ${t?`<button class="btn-primary" data-play-relic="${s.index}" data-mode="career">
                    ${a?"RESTORE":i?.completed?"REPLAY":"START"}
                  </button>
                  ${i?.completed?`<button class="btn-secondary" data-play-relic="${s.index}" data-mode="rush">⚡ RUSH</button>
                         <button class="btn-secondary" data-play-relic="${s.index}" data-mode="eco">💧 ECO</button>`:""}`:'<button class="btn-secondary" disabled>Complete Previous</button>'}
          </div>
        </div>`}).join(""),this.el.contractsGrid.querySelectorAll("[data-play-relic]").forEach(s=>{s.addEventListener("click",()=>{const t=Number(s.dataset.playRelic),i=s.dataset.mode||"career";this.closeModals(),this.loadRelic(t,i)})})}openSettings(){this.foley.playClick(),this.paused=!0,this.isSpraying=!1,N.gameplayStop(),this.el.settingsModal.classList.remove("hidden")}closeModals(){this.el.shopModal.classList.add("hidden"),this.el.contractsModal.classList.add("hidden"),this.el.achievementsModal.classList.add("hidden"),this.el.settingsModal.classList.add("hidden"),this.el.completeModal.classList.add("hidden"),this.paused=!1,this.started&&!this.contractComplete&&!this.showroomActive&&N.gameplayStart()}bindEvents(){window.addEventListener("resize",()=>{const t=Math.min(window.devicePixelRatio||1,this.useBloom?2:1.35);this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(t),this.renderer.setSize(window.innerWidth,window.innerHeight),this.composer.setPixelRatio(t),this.composer.setSize(window.innerWidth,window.innerHeight),this.bloomPass.setSize(window.innerWidth,window.innerHeight),this.fxaaPass.uniforms.resolution.value.set(1/Math.max(1,window.innerWidth*t),1/Math.max(1,window.innerHeight*t)),this.el.cleanLabel.textContent=window.innerWidth<=860?this.currentRelicDef.name.toUpperCase():"RESTORATION"}),this.canvas.addEventListener("contextmenu",t=>t.preventDefault()),this.canvas.addEventListener("pointerdown",t=>{if(this.showroomActive||this.beforeAfterActive){this.isRotatingDrag=!0,this.lastDragX=t.clientX;return}if(!(!this.started||this.paused)){if(t.pointerType==="touch"?(this.isTouchInput=!0,this.el.reticle.classList.add("hidden"),this.activeTouches.set(t.pointerId,{x:t.clientX,y:t.clientY})):(this.isTouchInput=!1,this.el.reticle.classList.remove("hidden")),this.contractComplete){this.inspectingMasterpiece&&(this.isRotatingDrag=!0,this.lastDragX=t.clientX);return}if(this.foley.unlock(),t.pointerType==="touch"&&this.activeTouches.size>=2){this.isSpraying=!1,this.isRotatingDrag=!0;let i=0;for(const a of this.activeTouches.values())i+=a.x;this.lastTwoFingerX=i/this.activeTouches.size;return}if(this.updatePointerCoords(t.clientX,t.clientY),t.button===2||t.button===1)this.isRotatingDrag=!0,this.lastDragX=t.clientX;else{this.isSpraying=!0,this.el.reticle.classList.add("spraying");try{this.canvas.setPointerCapture(t.pointerId)}catch{}}}}),window.addEventListener("pointermove",t=>{if(this.draggingDivider){this.applyBeforeAfterSplit(t.clientX/Math.max(1,window.innerWidth));return}if(t.pointerType==="touch"&&this.activeTouches.has(t.pointerId)&&(this.activeTouches.set(t.pointerId,{x:t.clientX,y:t.clientY}),this.activeTouches.size>=2)){let i=0;for(const n of this.activeTouches.values())i+=n.x;const a=i/this.activeTouches.size,o=a-this.lastTwoFingerX;this.lastTwoFingerX=a,this.turntableAngle+=o*.014,this.turntableTargetVel=Math.max(-5.5,Math.min(5.5,o*.28)),this.hasRotatedOnce=!0;return}if(this.updatePointerCoords(t.clientX,t.clientY),this.isRotatingDrag&&this.activeTouches.size<2){const i=t.clientX-this.lastDragX;this.lastDragX=t.clientX,this.turntableAngle+=i*.011,this.turntableTargetVel=Math.max(-5.5,Math.min(5.5,i*.24)),this.hasRotatedOnce=!0}});const e=t=>{if(this.draggingDivider=!1,t.pointerType==="touch"){this.activeTouches.delete(t.pointerId),this.activeTouches.size===0&&(this.isSpraying=!1,this.isRotatingDrag=!1,this.el.reticle.classList.remove("spraying"));return}t.button===2||t.button===1||this.inspectingMasterpiece?this.isRotatingDrag=!1:(this.isSpraying=!1,this.el.reticle.classList.remove("spraying"))};window.addEventListener("pointerup",e),window.addEventListener("pointercancel",e),window.addEventListener("blur",()=>{this.isSpraying=!1,this.isRotatingDrag=!1,this.activeTouches.clear(),this.keysDown.clear(),this.foley.updateSpray(!1,this.activeTool,!1,null,!1)}),document.addEventListener("visibilitychange",()=>{const t=document.hidden;this.foley.setHiddenMuted(t),t&&(this.isSpraying=!1,this.isRotatingDrag=!1,this.activeTouches.clear(),this.keysDown.clear(),this.foley.updateSpray(!1,this.activeTool,!1,null,!1),this.save.save())}),this.canvas.addEventListener("wheel",t=>{if(this.showroomActive||this.beforeAfterActive){this.isRotatingDrag=!0,this.lastDragX=t.clientX;return}!this.started||this.paused||(t.preventDefault(),this.camDistanceScale=Math.max(.72,Math.min(1.38,this.camDistanceScale+t.deltaY*7e-4)))},{passive:!1}),window.addEventListener("keydown",t=>{if((t.code==="Space"||t.code==="ArrowUp"||t.code==="ArrowDown"||t.code==="ArrowLeft"||t.code==="ArrowRight")&&t.preventDefault(),!(t.repeat&&["1","2","3","4","5","6","f","F","q","Q","r","R","v","V","m","M"].includes(t.key))){if(this.keysDown.add(t.code),!this.started){(t.code==="Space"||t.code==="Enter")&&this.startWorkshop();return}if(t.code==="Escape"){this.beforeAfterActive?this.exitBeforeAfter():this.showroomActive?this.exitShowroom():this.paused?this.closeModals():this.openSettings();return}this.paused||(t.key==="1"?this.selectTool("water"):t.key==="2"?this.selectTool("foam"):t.key==="3"?this.selectTool("stripper"):t.key==="4"?this.selectTool("turbo"):t.key==="5"?this.selectTool("laser"):t.key==="6"?this.selectTool("polish"):t.key==="f"||t.key==="F"?this.cycleNozzleFan():t.key==="q"||t.key==="Q"?this.triggerRadar():t.key==="r"||t.key==="R"?this.toggleAutoSpin():t.key==="v"||t.key==="V"?this.cycleCameraAngle():(t.key==="m"||t.key==="M")&&this.toggleMute())}}),window.addEventListener("keyup",t=>{this.keysDown.delete(t.code)}),this.el.btnPlay.addEventListener("click",t=>{t.stopPropagation(),this.startWorkshop()}),this.el.titleScreen.addEventListener("click",()=>{this.startWorkshop()}),this.el.onboardingToast.addEventListener("click",()=>{this.el.onboardingToast.classList.add("hidden")}),document.querySelectorAll(".tool-btn").forEach(t=>{t.addEventListener("click",()=>{this.selectTool(t.dataset.tool)})}),this.el.btnRadar.addEventListener("click",()=>this.triggerRadar()),this.el.btnAutoSpin.addEventListener("click",()=>this.toggleAutoSpin()),this.el.btnFanAngle.addEventListener("click",()=>this.cycleNozzleFan()),document.getElementById("btn-cam-angle").addEventListener("click",()=>this.cycleCameraAngle()),document.getElementById("btn-showroom").addEventListener("click",()=>this.openShowroom()),document.getElementById("btn-exit-showroom").addEventListener("click",()=>this.exitShowroom()),document.getElementById("btn-showroom-prev").addEventListener("click",()=>{this.showroomList.length!==0&&(this.foley.playClick(),this.showroomIdx=(this.showroomIdx-1+this.showroomList.length)%this.showroomList.length,this.loadShowroomRelic(this.showroomIdx))}),document.getElementById("btn-showroom-next").addEventListener("click",()=>{this.showroomList.length!==0&&(this.foley.playClick(),this.showroomIdx=(this.showroomIdx+1)%this.showroomList.length,this.loadShowroomRelic(this.showroomIdx))}),document.getElementById("btn-achievements").addEventListener("click",()=>this.openAchievements()),document.getElementById("btn-close-achievements").addEventListener("click",()=>this.closeModals()),this.el.btnBeforeAfter.addEventListener("click",()=>this.enterBeforeAfter()),this.el.btnExitBa.addEventListener("click",()=>this.exitBeforeAfter()),this.el.baDivider.addEventListener("pointerdown",t=>{t.stopPropagation(),this.draggingDivider=!0}),document.querySelectorAll("#tier-tabs .tier-tab").forEach(t=>{t.addEventListener("click",()=>{this.foley.playClick(),this.activeTierFilter=t.dataset.tier??"all",document.querySelectorAll("#tier-tabs .tier-tab").forEach(i=>i.classList.toggle("active",i===t)),this.renderContracts()})}),document.getElementById("btn-zen-contract").addEventListener("click",()=>{this.foley.playClick(),this.zenSeed+=1;const t=It(this.save.getUnlockedRelicCount(),this.zenSeed+Date.now()%97);this.closeModals(),this.loadRelic(t.index,"zen",t)});const s=(t,i)=>{const a=document.getElementById(t),o=c=>{c.preventDefault(),this.btnRotDir=i,this.hasRotatedOnce=!0},n=()=>{this.btnRotDir===i&&(this.btnRotDir=0)};a.addEventListener("pointerdown",o),window.addEventListener("pointerup",n),a.addEventListener("pointerleave",n)};s("btn-rot-left",-1),s("btn-rot-right",1),document.getElementById("btn-shop").addEventListener("click",()=>this.openShop()),document.getElementById("btn-close-shop").addEventListener("click",()=>this.closeModals()),document.getElementById("btn-contracts").addEventListener("click",()=>this.openContracts()),document.getElementById("btn-close-contracts").addEventListener("click",()=>this.closeModals()),document.getElementById("btn-settings").addEventListener("click",()=>this.openSettings()),document.getElementById("btn-close-settings").addEventListener("click",()=>this.closeModals()),document.getElementById("btn-resume-settings").addEventListener("click",()=>this.closeModals()),document.getElementById("btn-mute").addEventListener("click",()=>this.toggleMute()),this.el.btnTurboBoost.addEventListener("click",async()=>{this.foley.playClick(),(ue.available?await ue.reward():N.available?await N.requestRewardedAd():!0)&&(this.surgeTimeLeft=45,this.updateBoostVisibility(),this.spawnFloatingText(new S(0,1.4,0),"⚡ 2x SUPER PRESSURE ACTIVE!",!0))}),this.el.btnDoublePayout.addEventListener("click",async()=>{if(this.doubleClaimed)return;this.foley.playClick(),(ue.available?await ue.reward():N.available?await N.requestRewardedAd():!0)&&(this.doubleClaimed=!0,this.save.state.coins+=this.lastPayoutTotal,this.save.state.totalEarned+=this.lastPayoutTotal,this.save.save(),this.el.btnDoublePayout.classList.add("hidden"),this.el.payoutTotal.textContent=`+$${this.lastPayoutTotal*2} (2x!)`,this.syncHudProgress(!0),this.foley.playPartCleanPop())}),this.el.btnNextRelic.addEventListener("click",async()=>{if(this.foley.playClick(),this.el.completeModal.classList.add("hidden"),this.save.state.contractsCompleted>=2&&(ue.available?await ue.interstitial():N.available&&await N.requestMidgameAd()),this.gameMode==="zen"){this.zenSeed+=1;const t=It(this.save.getUnlockedRelicCount(),this.zenSeed+Date.now()%97);this.loadRelic(t.index,"zen",t),N.gameplayStart()}else this.currentRelicDef.index<re.length-1?(this.loadRelic(this.currentRelicDef.index+1,"career"),N.gameplayStart()):this.openContracts()}),this.el.btnInspect360.addEventListener("click",()=>{this.foley.playClick(),this.inspectingMasterpiece=!0,this.el.completeModal.classList.add("hidden"),this.el.inspectBar.classList.remove("hidden")}),this.el.btnExitInspect.addEventListener("click",()=>{this.foley.playClick(),this.inspectingMasterpiece=!1,this.el.inspectBar.classList.add("hidden"),this.el.completeModal.classList.remove("hidden")}),this.el.btnReplayRush.addEventListener("click",()=>{this.foley.playClick(),this.el.completeModal.classList.add("hidden"),this.loadRelic(this.currentRelicDef.index,"rush"),N.gameplayStart()}),this.el.btnReplayEco.addEventListener("click",()=>{this.foley.playClick(),this.el.completeModal.classList.add("hidden"),this.loadRelic(this.currentRelicDef.index,"eco"),N.gameplayStart()}),this.el.settingVolume.addEventListener("input",()=>{const t=Number(this.el.settingVolume.value)/100;this.save.state.settings.volume=t,this.foley.setVolume(t),this.save.save()}),this.el.settingTheme.addEventListener("change",()=>{const t=this.el.settingTheme.value;this.save.state.settings.theme=t,this.workshop.setTheme(t),document.body.classList.toggle("theme-dusk",t!=="light"),this.save.save()}),this.el.settingQuality.addEventListener("change",()=>{const t=this.el.settingQuality.value;this.save.state.settings.quality=t,this.workshop.setQuality(t,this.renderer),this.useBloom=t==="high",this.bloomPass.enabled=this.useBloom;const i=Math.min(window.devicePixelRatio||1,this.useBloom?2:1.35);this.composer.setPixelRatio(i),this.composer.setSize(window.innerWidth,window.innerHeight),this.fxaaPass.uniforms.resolution.value.set(1/Math.max(1,window.innerWidth*i),1/Math.max(1,window.innerHeight*i)),this.save.save()}),document.getElementById("btn-reset-save").addEventListener("click",()=>{window.confirm("Reset all workshop funds, upgrades, and relic records?")&&(this.save.reset(),this.applySavedSettings(),this.syncVisualUpgrades(),this.closeModals(),this.loadRelic(0,"career"))})}toggleMute(){this.save.state.settings.muted=!this.save.state.settings.muted,this.foley.setUserMuted(this.save.state.settings.muted),this.syncMuteIcons(),this.save.save()}toggleAutoSpin(){this.autoSpin=!this.autoSpin,this.el.btnAutoSpin.classList.toggle("active",this.autoSpin),this.hasRotatedOnce=!0,this.foley.playClick()}cycleCameraAngle(){this.camPresetIdx=(this.camPresetIdx+1)%Dt.length,this.foley.playClick()}updatePointerCoords(e,s){this.pointerScreen.x=e,this.pointerScreen.y=s,this.pointerNDC.x=e/window.innerWidth*2-1,this.pointerNDC.y=-(s/window.innerHeight)*2+1,this.el.reticle.style.left=`${e}px`,this.el.reticle.style.top=`${s}px`}}async function Ei(){const p=document.getElementById("loading-bar-fill"),e=document.getElementById("loading-screen"),s=document.getElementById("game-canvas"),t=window.Wavedash;p.style.width="35%",t?.updateLoadProgressZeroToOne?.(.3),ue.loading(35),await N.init(),N.loadingStart(),p.style.width="70%",t?.updateLoadProgressZeroToOne?.(.7),ue.loading(70);const i=new Bi(s);p.style.width="100%",N.loadingStop(),t?.updateLoadProgressZeroToOne?.(1),t?.init(),ue.loading(100),ue.loaded(),requestAnimationFrame(()=>{e.classList.add("hidden"),i.showTitle()})}Ei();
