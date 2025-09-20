import { Selection } from '@shared/schema';

export function formatRef(selection: Selection): string {
  if (selection.start === selection.end) {
    return `${selection.book} ${selection.chapter}:${selection.start}`;
  }
  return `${selection.book} ${selection.chapter}:${selection.start}–${selection.end}`;
}

export function createThreadId(selection: Selection): string {
  return `${selection.book}-${selection.chapter}-${selection.start}-${selection.end}-${Date.now()}`;
}