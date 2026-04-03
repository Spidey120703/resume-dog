/*
 * A4 相关的常量定义
 */

/**
 * A4 的标准宽高比（210mm x 297mm）
 *
 * @constant {number}
 * @example
 * // 已知宽度求高度
 * const height = width / A4PageRatio;
 * // 已知高度求宽度
 * const width = A4PageRatio / height;
 */
export const A4PageRatio: number = 21 / 29.7;

/**
 * 预览视口的默认宽度
 *
 * @constant {number}
 * @example
 * `${ViewportWidth}px`
 */
export const ViewportWidth: number = 820;

/**
 * 预览视口中 A4 比例下的页高度
 *
 * @constant {number}
 * @see {@link A4PageRatio}
 * @see {@link ViewportWidth}
 */
export const A4ScaledHeight: number = ViewportWidth / A4PageRatio;

/**
 * 页分隔的行高
 *
 * @constant {number}
 * @example
 * `${PageSeparatorHeight}px`
 */
export const PageSeparatorHeight: number = 21;
