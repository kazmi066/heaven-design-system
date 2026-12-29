import { escapeHtml } from "./html";

interface ControlBase {
  /** Attribute the control sets, unless `content` is given. */
  name: string;
  label: string;
  /** Writes the attribute even at its starting value, for labels and the like. */
  always?: boolean;
}

export interface SelectControl extends ControlBase {
  kind: "select";
  options: readonly string[];
  value: string;
}

export interface SwitchControl extends ControlBase {
  kind: "switch";
  value: boolean;
  /** Markup placed inside the element when on, instead of an attribute. */
  content?: string;
}

export interface TextControl extends ControlBase {
  kind: "text";
  value: string;
}

/** A text control named `content` sets the text inside the element. */
export type Control = SelectControl | SwitchControl | TextControl;

export type ControlValues = Record<string, string | boolean>;

export interface Playground {
  tag: string;
  controls: Control[];
  /** Attributes that are always set and have no control. */
  attributes?: string[];
  /** Markup that is always inside the element, one entry per line. */
  children?: string[];
}

export const defaultValues = (controls: readonly Control[]): ControlValues =>
  Object.fromEntries(controls.map(({ name, value }) => [name, value]));

/** Writes the element the way a person would: no attribute at its default. */
export const renderElement = (
  {
    tag,
    controls,
    attributes: fixedAttributes = [],
    children: fixedChildren = [],
  }: Playground,
  values: ControlValues,
): string => {
  const attributes = [...fixedAttributes];
  const children = [...fixedChildren];

  for (const control of controls) {
    const value = values[control.name];

    if (control.kind === "switch") {
      if (value && control.content) {
        children.unshift(control.content);
      } else if (value) {
        attributes.push(control.name);
      }
    } else if (control.name === "content") {
      children.push(escapeHtml(String(value)).replaceAll("&quot;", '"'));
    } else if (value !== control.value || (control.always && value)) {
      attributes.push(`${control.name}="${escapeHtml(String(value))}"`);
    }
  }

  const open = `<${[tag, ...attributes].join(" ")}>`;

  return children.length > 1
    ? `${open}\n  ${children.join("\n  ")}\n</${tag}>`
    : `${open}${children.join("")}</${tag}>`;
};
