// The "real" look: physically-motivated light, relief, contact shadow, reflections. Every dial is here.
// LOOK=cartoon (or --props='{"look":"cartoon"}') renders the original flat style for comparison.
import { Effect, EffectAttribute, BlendFunction } from "postprocessing";
import { Uniform, PerspectiveCamera } from "three";
import { getInputProps } from "remotion";

export const REAL = (getInputProps() as { look?: string }).look !== "cartoon";
export const DIAL = {
  relief: 0.05,       // m of bump taken from each painted texture (0 = flat)
  sun: 1.25,          // direct light strength
  sky: 1.15,          // ambient (sky dome) strength
  sat: 0.8,           // world colour saturation
  ink: 0.45,          // world outline width x
  cardInk: 0.55,      // character outline width x
  round: 0.85,        // how 3D the heads and bodies are shaded
  ao: 1.1,            // contact shadow strength
  aoRadius: 0.7,      // m
};

const frag = /* glsl */ `
uniform vec2 proj; uniform float radius; uniform float strength;
vec3 posAt(vec2 uv) { float z = getViewZ(readDepth(uv)); return vec3((uv * 2.0 - 1.0) * -z / proj, z); }
void mainImage(const in vec4 inputColor, const in vec2 uv, const in float depth, out vec4 outputColor) {
  vec3 P = posAt(uv);
  if (-P.z > 120.0) { outputColor = inputColor; return; }
  // normal from the nearer neighbour on each axis, so silhouettes do not smear
  vec2 dx = vec2(texelSize.x, 0.0), dy = vec2(0.0, texelSize.y);
  vec3 r = posAt(uv + dx) - P, l = P - posAt(uv - dx), u = posAt(uv + dy) - P, d = P - posAt(uv - dy);
  vec3 N = normalize(cross(abs(r.z) < abs(l.z) ? r : l, abs(u.z) < abs(d.z) ? u : d));
  float R = min(radius * proj.y * 0.5 / -P.z, 0.12), sum = 0.0;   // radius in screen heights
  for (int i = 0; i < 48; i++) {                                   // fixed pattern: no noise, no flicker
    float k = (float(i) + 0.5) / 48.0, a = float(i) * 2.39996323;
    vec3 v = posAt(uv + vec2(cos(a) * resolution.y / resolution.x, sin(a)) * k * R) - P;
    float q = dot(v, v), f = max(1.0 - q / (radius * radius), 0.0);
    sum += f * f * max(dot(v, N) - 0.01 - 0.002 * -P.z, 0.0) / (sqrt(q) + 0.02);
  }
  float ao = clamp(1.0 - strength * 3.0 * sum / 48.0, 0.25, 1.0);
  ao = mix(ao, 1.0, smoothstep(60.0, 120.0, -P.z));
  outputColor = vec4(inputColor.rgb * pow(vec3(ao), vec3(0.85, 1.0, 1.0)), inputColor.a);
}`;

/** Deterministic screen-space contact shadow. CONVOLUTION keeps it in its own pass, before the lens blur. */
export class ContactShadow extends Effect {
  constructor() {
    super("ContactShadow", frag, {
      blendFunction: BlendFunction.NORMAL, attributes: EffectAttribute.DEPTH | EffectAttribute.CONVOLUTION,
      uniforms: new Map<string, Uniform>([["proj", new Uniform([1, 1])], ["radius", new Uniform(DIAL.aoRadius)], ["strength", new Uniform(DIAL.ao)]]),
    });
  }
  setCamera(c: PerspectiveCamera) { const e = c.projectionMatrix.elements; this.uniforms.get("proj")!.value = [e[0], e[5]]; }
}
