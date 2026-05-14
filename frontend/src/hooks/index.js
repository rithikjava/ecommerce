import { useDispatch, useSelector } from 'react-redux';
import { useCallback, useState, useEffect } from 'react';

// useAuth hook
export const useAuth = () => {
  const dispatch = useDispatch();
  const auth = useSelector(state => state.auth);
  
  return {
    ...auth,
    dispatch
  };
};

// useProducts hook
export const useProducts = () => {
  const dispatch = useDispatch();
  const products = useSelector(state => state.products);
  
  return {
    ...products,
    dispatch
  };
};

// useCart hook
export const useCart = () => {
  const dispatch = useDispatch();
  const cart = useSelector(state => state.cart);
  
  return {
    ...cart,
    dispatch
  };
};

// useOrders hook
export const useOrders = () => {
  const dispatch = useDispatch();
  const orders = useSelector(state => state.orders);
  
  return {
    ...orders,
    dispatch
  };
};

// useLocalStorage hook
export const useLocalStorage = (key, initialValue) => {
  const getValue = useCallback(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(error);
      return initialValue;
    }
  }, [key, initialValue]);

  const setValue = useCallback((value) => {
    try {
      const valueToStore = value instanceof Function ? value(getValue()) : value;
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(error);
    }
  }, [key, getValue]);

  return [getValue(), setValue];
};

// useFetch hook
export const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch(url);
        if (!response.ok) throw new Error('Network error');
        const json = await response.json();
        setData(json);
      } catch (error) {
        setError(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [url]);

  return { data, loading, error };
};

import React from 'react';
