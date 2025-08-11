import React, { useState, FormEvent } from 'react';

const TaskSubmission = () => {
  const [taskFile, setTaskFile] = useState<File | null>(null);
  const [dataFile, setDataFile] = useState<File | null>(null);
  const [status, setStatus] = useState<string>('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, fileType: 'task' | 'data') => {
    if (e.target.files && e.target.files.length > 0) {
      if (fileType === 'task') {
        setTaskFile(e.target.files[0]);
      } else {
        setDataFile(e.target.files[0]);
      }
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!taskFile || !dataFile) {
      setStatus('Mohon unggah kedua berkas.');
      return;
    }

    setStatus('Mengirim tugas...');

    const formData = new FormData();
    formData.append('taskFile', taskFile);
    formData.append('dataFile', dataFile);

    try {
      // Endpoint ini adalah placeholder. Ganti dengan endpoint backend Anda.
      const response = await fetch('http://localhost:3001/submit-task', {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        setStatus('Tugas berhasil dikirim! Menunggu hasil...');
      } else {
        setStatus('Gagal mengirim tugas. Silakan coba lagi.');
      }
    } catch (error) {
      console.error('Error:', error);
      setStatus('Terjadi kesalahan koneksi.');
    }
  };

  return (
    <div className="task-submission-container">
      <h2>Kirim Tugas Komputasi</h2>
      <p>Unggah skrip Python (.py) dan data yang diperlukan (.zip, .csv).</p>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="taskFile">Skrip Tugas (.py):</label>
          <input type="file" id="taskFile" onChange={(e) => handleFileChange(e, 'task')} />
        </div>
        <div className="form-group">
          <label htmlFor="dataFile">Berkas Data:</label>
          <input type="file" id="dataFile" onChange={(e) => handleFileChange(e, 'data')} />
        </div>
        <button type="submit" disabled={status.includes('Mengirim')}>
          Kirim Tugas
        </button>
      </form>
      {status && <p className="status-message">{status}</p>}
    </div>
  );
};

export default TaskSubmission;