import { useState } from 'react';
import api, { getApiError } from '../api/axiosClient';
import { Modal } from './Modal';
import { InputField } from './InputField';
import { Button } from './Button';

const EMPTY = { currentPassword: '', newPassword: '', confirmPassword: '' };

export const ChangePasswordModal = ({ isOpen, onClose }) => {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleClose = () => {
    setForm(EMPTY);
    setErrors({});
    setFormError('');
    setSuccess(false);
    setSubmitting(false);
    onClose();
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
    setFormError('');
  };

  const validate = () => {
    const next = {};
    if (!form.currentPassword) next.currentPassword = 'Vui lòng nhập mật khẩu hiện tại.';
    if (form.newPassword.length < 6) next.newPassword = 'Mật khẩu mới tối thiểu 6 ký tự.';
    else if (form.newPassword === form.currentPassword)
      next.newPassword = 'Mật khẩu mới phải khác mật khẩu hiện tại.';
    if (form.confirmPassword !== form.newPassword)
      next.confirmPassword = 'Xác nhận mật khẩu không khớp.';
    return next;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const clientErrors = validate();
    if (Object.keys(clientErrors).length) {
      setErrors(clientErrors);
      return;
    }

    setSubmitting(true);
    try {
      await api.post('/auth/change-password', {
        currentPassword: form.currentPassword,
        newPassword: form.newPassword,
      });
      setForm(EMPTY);
      setSuccess(true);
    } catch (err) {
      const { message, errors: fieldErrors } = getApiError(err);
      setErrors(fieldErrors);
      if (!Object.keys(fieldErrors).length) setFormError(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal isOpen={isOpen} title="Đổi mật khẩu" onClose={handleClose} maxWidth="max-w-md">
      {success ? (
        <div className="space-y-4">
          <p
            role="status"
            className="rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300"
          >
            Đổi mật khẩu thành công! Lần đăng nhập sau hãy dùng mật khẩu mới.
          </p>
          <Button className="w-full" onClick={handleClose}>
            Đóng
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <InputField
            label="Mật khẩu hiện tại"
            type="password"
            name="currentPassword"
            value={form.currentPassword}
            error={errors.currentPassword}
            required
            onChange={handleChange}
          />
          <InputField
            label="Mật khẩu mới"
            type="password"
            name="newPassword"
            value={form.newPassword}
            error={errors.newPassword}
            placeholder="Tối thiểu 6 ký tự"
            required
            onChange={handleChange}
          />
          <InputField
            label="Nhập lại mật khẩu mới"
            type="password"
            name="confirmPassword"
            value={form.confirmPassword}
            error={errors.confirmPassword}
            required
            onChange={handleChange}
          />
          {formError && (
            <p role="alert" className="text-sm text-rose-500">
              {formError}
            </p>
          )}
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={handleClose}>
              Hủy
            </Button>
            <Button type="submit" disabled={submitting}>
              {submitting ? 'Đang lưu...' : 'Đổi mật khẩu'}
            </Button>
          </div>
        </form>
      )}
    </Modal>
  );
};

export default ChangePasswordModal;