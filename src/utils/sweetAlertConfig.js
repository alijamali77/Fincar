import Swal from 'sweetalert2';
// <div className={'bg-brandBlue'}
// Create a custom SweetAlert instance with global configuration
const MaterialSwal = Swal.mixin({
  customClass: {
    confirmButton: 'bg-brandBlue hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-md shadow-sm transition-all duration-200 ml-2',
    cancelButton: 'bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 rounded-md shadow-sm transition-all duration-200',
    actions: 'mt-4',
    container: 'font-sans',
    title: 'text-gray-800 text-xl font-medium',
    htmlContainer: 'text-gray-600'
  },
  buttonsStyling: false, // Disable default styling
  reverseButtons: true,
  focusConfirm: false,
  showClass: {
    popup: 'animate__animated animate__fadeIn animate__faster'
  },
  hideClass: {
    popup: 'animate__animated animate__fadeOut animate__faster'
  }
});

export default MaterialSwal;