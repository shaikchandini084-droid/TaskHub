
export default function ProgressTracker({ tasks }) {
   
        tasks.filter((task) => task.completed).length / tasks.length * 100 || 0
        const totalTasks = tasks.length;
        const completedTasks = tasks.filter(task => task.completed).length;
        const progress = totalTasks === 0 ? 0 : (completedTasks / totalTasks) * 100;
         return (
        <div className="progress-tracker">
          <h2>Progress Tracker</h2>
          <p>{`You have completed ${completedTasks} out of ${totalTasks} tasks.`}</p>
          <div className="progress-bar">
            <div className="progress" style={{ width: `${progress}%` }}></div>
          </div>
        </div>
      );
}