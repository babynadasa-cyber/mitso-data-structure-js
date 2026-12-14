import { NotImplementedError } from '../extensions/index.js';

/**
 * Given a singly linked list of integers l and an integer k,
 * remove all elements from list l that have a value equal to k.
 */
export default function removeFromList(l, k) {
  if (!l) return null;

  // Создаём фиктивный узел, чтобы удобно обрабатывать удаление головы
  const dummy = { value: null, next: l };
  let current = dummy;

  while (current.next) {
    if (current.next.value === k) {
      current.next = current.next.next;
    } else {
      current = current.next;
    }
  }

  return dummy.next;
}
