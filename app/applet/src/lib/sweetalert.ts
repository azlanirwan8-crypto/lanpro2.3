import Swal from 'sweetalert2';
import 'animate.css';

export const confirmDeleteAlert = async (
  title: string = "Apakah Anda Yakin?",
  text: string = "Data ini akan dihapus secara permanen dan tidak dapat dikembalikan!"
): Promise<boolean> => {
  const result = await Swal.fire({
    title,
    text,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Ya, Hapus!',
    cancelButtonText: 'Batal',
    buttonsStyling: false,
    customClass: {
      confirmButton: 'px-5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-sm font-bold shadow-lg shadow-rose-100 transition-colors cursor-pointer mr-2 mt-2 w-32',
      cancelButton: 'px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-sm font-bold border border-slate-200 transition-colors cursor-pointer mt-2 w-32',
      popup: 'animate__animated animate__zoomIn border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-xl shadow-2xl',
      title: 'text-slate-900 dark:text-slate-100 text-xl font-black mt-2',
      htmlContainer: 'text-slate-500 dark:text-slate-400 text-sm font-semibold mt-2'
    },
    showClass: {
      popup: 'animate__animated animate__zoomIn animate__faster'
    },
    hideClass: {
      popup: 'animate__animated animate__zoomOut animate__faster'
    }
  });

  return result.isConfirmed;
};

export const showSuccessAlert = (
  title: string = "Berhasil!",
  text: string = "Data berhasil dihapus."
) => {
  Swal.fire({
    title,
    text,
    icon: 'success',
    timer: 2000,
    showConfirmButton: false,
    buttonsStyling: false,
    customClass: {
      popup: 'animate__animated animate__zoomIn border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-xl shadow-2xl',
      title: 'text-slate-900 dark:text-slate-100 text-xl font-black mt-2',
      htmlContainer: 'text-slate-500 dark:text-slate-400 text-sm font-semibold mt-2'
    },
    showClass: {
      popup: 'animate__animated animate__zoomIn animate__faster'
    },
    hideClass: {
      popup: 'animate__animated animate__zoomOut animate__faster'
    }
  });
};
