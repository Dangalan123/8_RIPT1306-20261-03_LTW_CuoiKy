import { useState } from 'react';
import api, { getApiError } from '../api/axiosClient';
import { Modal } from './Modal';
import { InputField } from './InputField';
import { Button } from './Button';

const EMPTY = { currentPassword: '', newPassword: '', confirmPassword: '' };

export const ChangePasswordModal = ({ isOpen, onClose }) => {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleClose = () => {
    setForm(EMPTY);
    setErrors({});
    setMessage('');
    setSuccess(false);
    setSubmitting(false);
    onClose();
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
    setMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    const nextErrors = {};
    if (!form.currentPassword) nextErrors.currentPassword = 'Vui lòng nhập mật khẩu hiện tại.';
    if (form.newPassword.length < 6) nextErrors.newPassword = 'Mật khẩu mới tối thiểu 6 ký tự.';
    else if (form.newPassword === form.currentPassword)
      nextErrors.newPassword = 'Mật khẩu mới phải khác mật khẩu hiện tại.';
    if (form.confirmPassword !== form.newPassword)
      nextErrors.confirmPassword = 'Mật khẩu nhập lại không khớp.';

    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    try {
      await api.post('/auth/change-password', {
        currentPassword: form.currentPassword,
        newPassword: form.newPassword,
      });
      setForm(EMPTY);
      setErrors({});
      setMessage('Đổi mật khẩu thành công.');
      setSuccess(true);
    } catch (err) {
      const apiError = getApiError(err);
      setErrors(apiError.errors);
      setMessage(apiError.message);
      setSuccess(false);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal isOpen={isOpen} title="Đổi mật khẩu" onClose={handleClose} maxWidth="max-w-md">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
        <InputField
          label="Mật khẩu hiện tại"
          type="password"
          name="currentPassword"
          value={form.currentPassword}
          error={errors.currentPassword}
          onChange={handleChange}
          required
        />
        <InputField
          label="Mật khẩu mới"
          type="password"
          name="newPassword"
          value={form.newPassword}
          placeholder="Tối thiểu 6 ký tự"
          error={errors.newPassword}
          onChange={handleChange}
          required
        />
        <InputField
          label="Nhập lại mật khẩu mới"
          type="password"
          name="confirmPassword"
          value={form.confirmPassword}
          error={errors.confirmPassword}
          onChange={handleChange}
          required
        />

        {message && (
          <p
            role="status"
            className={`text-sm ${success ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500'}`}
          >
            {message}
          </p>
        )}

        <div className="flex justify-end gap-2">
          <Button variant="secondary" onClick={handleClose}>
            {success ? 'Đóng' : 'Hủy'}
          </Button>
          {!success && (
            <Button type="submit" disabled={submitting}>
              {submitting ? 'Đang lưu...' : 'Đổi mật khẩu'}
            </Button>
          )}
        </div>
      </form>
    </Modal>
  );
};

export default ChangePasswordModal;
