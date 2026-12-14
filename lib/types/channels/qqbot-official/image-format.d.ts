export declare function imageExtension(buf: Buffer): string | undefined;
/**
 * 按图片真实格式修正路径扩展名，保留文件名主体（纯函数）。
 * 未识别 / 已一致 / jpg≈jpeg 时原样返回，避免无意义改名。
 */
export declare function correctImageExt(path: string, buf: Buffer): string;
//# sourceMappingURL=image-format.d.ts.map