const LoginModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  if (!isOpen) return null;

  return (
    <div id="loginModal" className="modal" onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
    }}>
      <div className="modal-content">
        <button className="close-modal" onClick={onClose}>&times;</button>
        <h2 style={{ marginBottom: '2rem', fontFamily: 'var(--font-heading)' }}>會員登入</h2>
        <form onSubmit={(e) => e.preventDefault()}>
          <div className="form-group">
            <label>電子郵件</label>
            <input type="email" placeholder="example@email.com" required />
          </div>
          <div className="form-group">
            <label>密碼</label>
            <input type="password" placeholder="輸入您的密碼" required />
          </div>
          <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '1rem' }}>立即登入</button>
          <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            還沒有帳號？ <a href="#" style={{ color: 'var(--primary)', textDecoration: 'none' }}>點此註冊</a>
          </p>
        </form>
      </div>
    </div>
  );
};

export default LoginModal;
