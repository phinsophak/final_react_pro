// store/card.js

export let cart = [];

let listeners = [];

export const subscribe = (fn) => {
  listeners.push(fn);
};

export const notify = () => {
  listeners.forEach(fn => fn());
};

export const AddToCart = (item) => {
  cart.push({ ...item, qty: 1 });
  notify();
};

export const removeFromCart = (index) => {
  cart.splice(index, 1);
  notify();
};