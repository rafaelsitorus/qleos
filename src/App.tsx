import TaskSubmission from './components/TaskSubmission';
import './App.css'; // Pastikan Anda mengimpor file CSS utama

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Selamat Datang di Qleos</h1>
      </header>
      <main>
        <TaskSubmission />
      </main>
    </div>
  );
}

export default App;