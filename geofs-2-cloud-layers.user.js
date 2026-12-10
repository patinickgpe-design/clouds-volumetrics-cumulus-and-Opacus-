// ==UserScript==
// @name         GeoFS 2 Volumetric Cloud Layers (Cumulus + 6km Upper Layer)
// @namespace    https://github.com
// @version      1.0
// @description  Adds a second real volumetric cloud layer (5km base, 6km thickness) above the native Cumulus clouds in GeoFS.
// @author       Você
// @match        *://*about:sanitized*
// @run-at       document-start
// @grant        unsafeWindow
// ==/UserScript==

(function() {
    'use strict';

    var targetWindow = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;

    function injectCloudLayers(orig) {
        return function(shader, source) {
            if (source && source.includes('vec2 toTop = raySphereIntersect(start, dir, cloudTopRadius);')) {
                source = source.replace(
                    'vec2 toTop = raySphereIntersect(start, dir, cloudTopRadius);',
                    'vec2 toTop = raySphereIntersect(start, dir, realPlanetRadius + 11500.0);'
                );
                source = source.replace('if (startHeight > cloudTop)', 'if (startHeight > 11500.0)');
                source = source.replace('cloudTop_radius = cloudBase_radius + cloudThickness;', 'cloudTop_radius = realPlanetRadius + 11500.0;');

                if (!source.includes('hRatio2')) {
                    var injection = `
                        float hRatio2 = (height - 5000.0) / 6000.0;
                        if (hRatio2 > 0.0 && hRatio2 < 1.0) {
                            vec3 p2 = p * 0.45 + wind * 1.5;
                            float shape2 = noise(p2 * 0.3);
                            float shapeHeight2 = noise(p2 * 0.05);
                            float bn2 = 0.50000 * noise(p2);
                            if (lod >= 1) bn2 += 0.20000 * noise(p2 * 2.0);
                            float cn2 = saturate((shapeHeight2 - 0.35) * 2.0) * saturate(1.0 - pow(hRatio2 - 0.5, 2.0) * 3.5);
                            float cu2 = saturate(1.0 - pow(hRatio2 - 0.35, 2.0) * 12.0) * shapeHeight2;
                            float dens2 = saturate(cu2 + cn2) * 2.8 * finalCoverage;
                            dens2 -= (1.0 - shape2);
                            dens2 -= bn2;
                            dens = max(dens, clamp(dens2, 0.0, 1.0));
                        }
                        return clamp(dens, 0.0, 1.0);
                    `;
                    source = source.replace('return clamp(dens, 0.0, 1.0);', injection);
                }
                console.log("[GeoFS 2 Cloud Layers] Upper volumetric layer active!");
            }
            return orig.call(this, shader, source);
        };
    }

    if (targetWindow.WebGLRenderingContext) {
        var orig1 = targetWindow.WebGLRenderingContext.prototype.shaderSource;
        targetWindow.WebGLRenderingContext.prototype.shaderSource = injectCloudLayers(orig1);
    }
    if (targetWindow.WebGL2RenderingContext) {
        var orig2 = targetWindow.WebGL2RenderingContext.prototype.shaderSource;
        targetWindow.WebGL2RenderingContext.prototype.shaderSource = injectCloudLayers(orig2);
    }
})();
