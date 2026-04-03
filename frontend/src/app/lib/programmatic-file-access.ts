/**
 * PFA - Programmatic File Access
 *
 * 本文件目的是通过原生组件，触发浏览器的默认文件操作行为
 */

/**
 * 下载功能
 *
 * @param fileName 下载保存的文件名
 * @param blob 下载的 Blob 对象
 */
export const useDownload = (fileName: string, blob: Blob) => {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.download = fileName;
  a.href = url;
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export interface UploadProps {
  accept?: string;
  multiple?: boolean;
  onSelected: (files: FileList) => void;
}

/**
 * 上传功能
 *
 * @param accept 可选，接受的文件类型（MIME类型 和 文件后缀 列表）
 * @param multiple 可选，是否多选，默认 false
 * @param onSelected 选择文件后触发的事件
 */
export const useUpload = ({ accept, multiple, onSelected }: UploadProps) => {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = accept;
  input.multiple = multiple;
  input.addEventListener('change', (event) => {
    const target = event.target as HTMLInputElement;
    const files: FileList = target.files;
    onSelected(files);
  });
  input.click();
}
