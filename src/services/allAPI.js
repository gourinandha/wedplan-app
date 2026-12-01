import apiService from '../api/apiService';

// Wedding profile
export const getWeddingAPI = () =>
  apiService('GET', '/weddings/1');

export const updateWeddingAPI = (weddingDetails) =>
  apiService('PATCH', '/weddings/1', weddingDetails);

// Vendors
export const getVendorsAPI = () =>
  apiService('GET', '/vendors');

// Tasks
export const getTasksAPI = () =>
  apiService('GET', '/tasks');

export const addTaskAPI = (task) =>
  apiService('POST', '/tasks', task);

export const updateTaskAPI = (taskId, taskDetails) =>
  apiService('PATCH', `/tasks/${taskId}`, taskDetails);

export const deleteTaskAPI = (taskId) =>
  apiService('DELETE', `/tasks/${taskId}`);

// Guests
export const getGuestsAPI = () =>
  apiService('GET', '/guests');

export const addGuestAPI = (guest) =>
  apiService('POST', '/guests', guest);

export const deleteGuestAPI = (guestId) =>
  apiService('DELETE', `/guests/${guestId}`);

// Booking requests
export const getBookingsAPI = () =>
  apiService('GET', '/bookings');

export const addBookingAPI = (booking) =>
  apiService('POST', '/bookings', booking);

export const deleteBookingAPI = (bookingId) =>
  apiService('DELETE', `/bookings/${bookingId}`);

export const updateBookingAPI = (bookingId, bookingDetails) =>
  apiService("PATCH", `/bookings/${bookingId}`, bookingDetails);