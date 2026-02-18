import { Component } from "react";
import { motion } from "framer-motion";
import { Target, TrendingUp, Calendar, CheckCircle, Award, Plus, Trash2 } from "lucide-react";
import ShapeNavigation from "../components/layout/ShapeNavigation";
import FloatingShapes from "../components/layout/FloatingShapes";
import confetti from "canvas-confetti";

// CLASS COMPONENT - Progress Tracker & Weekly Goals
class ProgressTracker extends Component {
  constructor(props) {
    super(props);
    
    // Initialize state
    this.state = {
      // Weekly goals
      weeklyGoals: [],
      newGoalText: "",
      goalCategory: "shapes",
      targetDate: "",
      priorityLevel: "medium",
      difficultyRating: "3",
      goalNotes: "",
      estimatedTime: "15",
      
      // Milestones achieved
      milestones: [
        { id: 1, text: "Learned first 3 shapes", completed: false, date: null },
        { id: 2, text: "Scored 50 points in game", completed: false, date: null },
        { id: 3, text: "5 day learning streak", completed: false, date: null },
        { id: 4, text: "Identified all basic shapes", completed: false, date: null },
        { id: 5, text: "Earned 20 stars", completed: false, date: null },
      ],
      
      // Learning stats
      totalSessionsThisWeek: 0,
      averageAccuracy: 0,
      favoriteShape: "circle",
      
      // UI state
      showSuccessMessage: false,
      editingGoalId: null,
    };
    
    // Bind methods
    this.addGoal = this.addGoal.bind(this);
    this.deleteGoal = this.deleteGoal.bind(this);
    this.toggleGoalComplete = this.toggleGoalComplete.bind(this);
    this.toggleMilestone = this.toggleMilestone.bind(this);
    this.handleInputChange = this.handleInputChange.bind(this);
    this.updateStats = this.updateStats.bind(this);
    this.celebrateAchievement = this.celebrateAchievement.bind(this);
  }
  
  // Lifecycle method - runs after component mounts
  componentDidMount() {
    // Load saved progress from localStorage
    const savedGoals = localStorage.getItem("weeklyGoals");
    const savedMilestones = localStorage.getItem("milestones");
    const savedStats = localStorage.getItem("learningStats");
    
    if (savedGoals) {
      this.setState({ weeklyGoals: JSON.parse(savedGoals) });
    }
    
    if (savedMilestones) {
      this.setState({ milestones: JSON.parse(savedMilestones) });
    }
    
    if (savedStats) {
      const stats = JSON.parse(savedStats);
      this.setState({
        totalSessionsThisWeek: stats.sessions || 0,
        averageAccuracy: stats.accuracy || 0,
        favoriteShape: stats.favoriteShape || "circle"
      });
    }
    
    console.log("Progress Tracker mounted and data loaded");
  }
  
  // Lifecycle method - runs when state updates
  componentDidUpdate(prevProps, prevState) {
    // Save to localStorage when goals change
    if (prevState.weeklyGoals !== this.state.weeklyGoals) {
      localStorage.setItem("weeklyGoals", JSON.stringify(this.state.weeklyGoals));
    }
    
    // Save to localStorage when milestones change
    if (prevState.milestones !== this.state.milestones) {
      localStorage.setItem("milestones", JSON.stringify(this.state.milestones));
    }
  }
  
  // Lifecycle method - cleanup
  componentWillUnmount() {
    console.log("Progress Tracker unmounting");
  }
  
  // Handle input changes
  handleInputChange(event) {
    const { name, value } = event.target;
    this.setState({ [name]: value });
  }
  
  // Add new weekly goal
  addGoal(event) {
    event.preventDefault();
    
    if (!this.state.newGoalText.trim()) {
      return;
    }
    
    const newGoal = {
      id: Date.now(),
      text: this.state.newGoalText,
      category: this.state.goalCategory,
      targetDate: this.state.targetDate,
      priority: this.state.priorityLevel,
      difficulty: this.state.difficultyRating,
      notes: this.state.goalNotes,
      estimatedTime: this.state.estimatedTime,
      completed: false,
      createdAt: new Date().toISOString()
    };
    
    this.setState({
      weeklyGoals: [...this.state.weeklyGoals, newGoal],
      newGoalText: "",
      targetDate: "",
      priorityLevel: "medium",
      difficultyRating: "3",
      goalNotes: "",
      estimatedTime: "15",
      showSuccessMessage: true
    });
    
    // Hide success message after 2 seconds
    setTimeout(() => {
      this.setState({ showSuccessMessage: false });
    }, 2000);
  }
  
  // Delete a goal
  deleteGoal(goalId) {
    this.setState({
      weeklyGoals: this.state.weeklyGoals.filter(goal => goal.id !== goalId)
    });
  }
  
  // Toggle goal completion
  toggleGoalComplete(goalId) {
    this.setState({
      weeklyGoals: this.state.weeklyGoals.map(goal => 
        goal.id === goalId 
          ? { ...goal, completed: !goal.completed }
          : goal
      )
    });
    
    // Celebrate if completing a goal
    const goal = this.state.weeklyGoals.find(g => g.id === goalId);
    if (goal && !goal.completed) {
      this.celebrateAchievement();
    }
  }
  
  // Toggle milestone completion
  toggleMilestone(milestoneId) {
    this.setState({
      milestones: this.state.milestones.map(milestone =>
        milestone.id === milestoneId
          ? {
              ...milestone,
              completed: !milestone.completed,
              date: !milestone.completed ? new Date().toLocaleDateString() : null
            }
          : milestone
      )
    });
    
    // Celebrate if completing a milestone
    const milestone = this.state.milestones.find(m => m.id === milestoneId);
    if (milestone && !milestone.completed) {
      this.celebrateAchievement();
    }
  }
  
  // Update learning stats
  updateStats(sessions, accuracy, shape) {
    this.setState({
      totalSessionsThisWeek: sessions,
      averageAccuracy: accuracy,
      favoriteShape: shape
    });
    
    const stats = {
      sessions: sessions,
      accuracy: accuracy,
      favoriteShape: shape
    };
    
    localStorage.setItem("learningStats", JSON.stringify(stats));
  }
  
  // Celebration animation
  celebrateAchievement() {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#6c5ce7']
    });
    
    const utterance = new SpeechSynthesisUtterance("Great achievement!");
    utterance.rate = 0.9;
    utterance.pitch = 1.3;
    speechSynthesis.speak(utterance);
  }
  
  // Calculate progress percentage
  calculateProgress() {
    if (this.state.weeklyGoals.length === 0) return 0;
    const completed = this.state.weeklyGoals.filter(g => g.completed).length;
    return Math.round((completed / this.state.weeklyGoals.length) * 100);
  }
  
  // Render method - required in class components
  render() {
    const {
      weeklyGoals,
      newGoalText,
      goalCategory,
      targetDate,
      priorityLevel,
      difficultyRating,
      goalNotes,
      estimatedTime,
      milestones,
      totalSessionsThisWeek,
      averageAccuracy,
      favoriteShape,
      showSuccessMessage
    } = this.state;
    
    const progressPercentage = this.calculateProgress();
    const completedMilestones = milestones.filter(m => m.completed).length;
    
    const categoryColors = {
      shapes: "bg-shape-blue",
      games: "bg-shape-orange",
      practice: "bg-shape-green",
      streak: "bg-shape-purple"
    };
    
    return (
      <div className="min-h-screen gradient-sky relative overflow-hidden">
        <FloatingShapes />
        <ShapeNavigation />
        
        <main className="relative z-10 pt-28 pb-12 px-4">
          <div className="max-w-6xl mx-auto">
            <motion.h1 
              className="font-bubble text-4xl md:text-6xl text-center text-foreground mb-4"
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
            >
              Progress Tracker 📊
            </motion.h1>
            
            <motion.p
              className="text-center text-muted-foreground font-nunito text-lg mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Track learning milestones and set weekly goals!
            </motion.p>
            
            {/* Success Message */}
            {showSuccessMessage && (
              <motion.div
                className="shape-card bg-shape-green text-primary-foreground p-4 mb-6 text-center max-w-md mx-auto"
                initial={{ scale: 0, y: -50 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0 }}
              >
                <p className="font-bubble text-xl">✅ Goal Added Successfully!</p>
              </motion.div>
            )}
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Left Column - Weekly Goals */}
              <div className="space-y-6">
                {/* Add New Goal Form */}
                <motion.div
                  className="shape-card bg-card p-6"
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  <h2 className="font-bubble text-3xl text-foreground mb-4 flex items-center gap-2">
                    <Target className="text-shape-orange" />
                    Weekly Goals
                  </h2>
                  
                  <form onSubmit={this.addGoal} className="space-y-4">
                    {/* Goal Text */}
                    <div>
                      <label className="block font-nunito font-bold text-foreground mb-2">
                        Goal Description *
                      </label>
                      <input
                        type="text"
                        name="newGoalText"
                        value={newGoalText}
                        onChange={this.handleInputChange}
                        className="w-full px-4 py-3 rounded-xl border-2 border-border focus:border-primary focus:outline-none font-nunito text-lg"
                        placeholder="E.g., Practice shapes for 15 minutes daily"
                        required
                      />
                    </div>
                    
                    {/* Category and Priority Row */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block font-nunito font-bold text-foreground mb-2">
                          Category *
                        </label>
                        <select
                          name="goalCategory"
                          value={goalCategory}
                          onChange={this.handleInputChange}
                          className="w-full px-4 py-3 rounded-xl border-2 border-border focus:border-primary focus:outline-none font-nunito text-lg"
                        >
                          <option value="shapes">Shape Learning</option>
                          <option value="games">Game Practice</option>
                          <option value="practice">Daily Practice</option>
                          <option value="streak">Streak Building</option>
                        </select>
                      </div>
                      
                      <div>
                        <label className="block font-nunito font-bold text-foreground mb-2">
                          Priority Level *
                        </label>
                        <select
                          name="priorityLevel"
                          value={priorityLevel}
                          onChange={this.handleInputChange}
                          className="w-full px-4 py-3 rounded-xl border-2 border-border focus:border-primary focus:outline-none font-nunito text-lg"
                        >
                          <option value="low">Low Priority</option>
                          <option value="medium">Medium Priority</option>
                          <option value="high">High Priority</option>
                        </select>
                      </div>
                    </div>
                    
                    {/* Target Date and Estimated Time Row */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block font-nunito font-bold text-foreground mb-2">
                          Target Date
                        </label>
                        <input
                          type="date"
                          name="targetDate"
                          value={targetDate}
                          onChange={this.handleInputChange}
                          className="w-full px-4 py-3 rounded-xl border-2 border-border focus:border-primary focus:outline-none font-nunito text-lg"
                        />
                      </div>
                      
                      <div>
                        <label className="block font-nunito font-bold text-foreground mb-2">
                          Estimated Time (minutes)
                        </label>
                        <select
                          name="estimatedTime"
                          value={estimatedTime}
                          onChange={this.handleInputChange}
                          className="w-full px-4 py-3 rounded-xl border-2 border-border focus:border-primary focus:outline-none font-nunito text-lg"
                        >
                          <option value="5">5 minutes</option>
                          <option value="10">10 minutes</option>
                          <option value="15">15 minutes</option>
                          <option value="20">20 minutes</option>
                          <option value="30">30 minutes</option>
                          <option value="45">45 minutes</option>
                          <option value="60">60 minutes</option>
                        </select>
                      </div>
                    </div>
                    
                    {/* Difficulty Rating */}
                    <div>
                      <label className="block font-nunito font-bold text-foreground mb-2">
                        Difficulty Rating: {difficultyRating}/5
                      </label>
                      <input
                        type="range"
                        name="difficultyRating"
                        min="1"
                        max="5"
                        value={difficultyRating}
                        onChange={this.handleInputChange}
                        className="w-full h-3 rounded-lg appearance-none cursor-pointer"
                        style={{
                          background: `linear-gradient(to right, hsl(140, 70%, 45%) 0%, hsl(45, 100%, 55%) 50%, hsl(0, 85%, 60%) 100%)`
                        }}
                      />
                      <div className="flex justify-between text-sm font-nunito text-muted-foreground mt-1">
                        <span>Easy</span>
                        <span>Medium</span>
                        <span>Hard</span>
                      </div>
                    </div>
                    
                    {/* Additional Notes */}
                    <div>
                      <label className="block font-nunito font-bold text-foreground mb-2">
                        Additional Notes (Optional)
                      </label>
                      <textarea
                        name="goalNotes"
                        value={goalNotes}
                        onChange={this.handleInputChange}
                        rows="3"
                        className="w-full px-4 py-3 rounded-xl border-2 border-border focus:border-primary focus:outline-none font-nunito resize-none"
                        placeholder="Add any extra details, tips, or reminders..."
                      />
                    </div>
                    
                    <motion.button
                      type="submit"
                      className="w-full bg-primary text-primary-foreground px-6 py-3 rounded-full font-bubble text-xl flex items-center justify-center gap-2"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Plus size={24} />
                      Add Goal
                    </motion.button>
                  </form>
                  
                  {/* Progress Bar */}
                  {weeklyGoals.length > 0 && (
                    <div className="mt-6">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-nunito font-bold">Weekly Progress</span>
                        <span className="font-bubble text-2xl text-shape-green">
                          {progressPercentage}%
                        </span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-4 overflow-hidden">
                        <motion.div
                          className="bg-gradient-to-r from-shape-green to-shape-blue h-full rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: `${progressPercentage}%` }}
                          transition={{ duration: 0.5 }}
                        />
                      </div>
                    </div>
                  )}
                </motion.div>
                
                {/* Goals List */}
                <motion.div
                  className="shape-card bg-card p-6"
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <h3 className="font-bubble text-2xl text-foreground mb-4">
                    This Week's Goals ({weeklyGoals.length})
                  </h3>
                  
                  {weeklyGoals.length === 0 ? (
                    <p className="text-muted-foreground font-nunito text-center py-8">
                      No goals yet. Add your first goal above! 🎯
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {weeklyGoals.map((goal, index) => (
                        <motion.div
                          key={goal.id}
                          className={`p-4 rounded-xl border-2 ${
                            goal.completed 
                              ? "bg-shape-green/10 border-shape-green" 
                              : "bg-muted/50 border-border"
                          }`}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.05 }}
                        >
                          <div className="flex items-start gap-3">
                            <button
                              onClick={() => this.toggleGoalComplete(goal.id)}
                              className="mt-1"
                            >
                              <CheckCircle
                                size={24}
                                className={goal.completed ? "text-shape-green fill-shape-green" : "text-muted-foreground"}
                              />
                            </button>
                            
                            <div className="flex-1">
                              <p className={`font-nunito text-lg font-bold ${
                                goal.completed ? "line-through text-muted-foreground" : "text-foreground"
                              }`}>
                                {goal.text}
                              </p>
                              
                              <div className="flex flex-wrap gap-2 mt-2">
                                <span className={`inline-block px-3 py-1 rounded-full text-sm font-bold ${categoryColors[goal.category]} text-primary-foreground`}>
                                  {goal.category}
                                </span>
                                
                                {goal.priority && (
                                  <span className={`inline-block px-3 py-1 rounded-full text-sm font-bold ${
                                    goal.priority === 'high' ? 'bg-destructive' : 
                                    goal.priority === 'medium' ? 'bg-shape-orange' : 
                                    'bg-shape-blue'
                                  } text-primary-foreground`}>
                                    {goal.priority} priority
                                  </span>
                                )}
                                
                                {goal.estimatedTime && (
                                  <span className="inline-block px-3 py-1 rounded-full text-sm bg-muted text-foreground">
                                    ⏱️ {goal.estimatedTime} min
                                  </span>
                                )}
                                
                                {goal.difficulty && (
                                  <span className="inline-block px-3 py-1 rounded-full text-sm bg-muted text-foreground">
                                    ⭐ Difficulty: {goal.difficulty}/5
                                  </span>
                                )}
                              </div>
                              
                              {goal.targetDate && (
                                <p className="text-sm text-muted-foreground mt-2">
                                  📅 Target: {new Date(goal.targetDate).toLocaleDateString()}
                                </p>
                              )}
                              
                              {goal.notes && (
                                <p className="text-sm text-muted-foreground mt-2 italic">
                                  💡 {goal.notes}
                                </p>
                              )}
                            </div>
                            
                            <button
                              onClick={() => this.deleteGoal(goal.id)}
                              className="text-destructive hover:scale-110 transition-transform"
                            >
                              <Trash2 size={20} />
                            </button>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </motion.div>
              </div>
              
              {/* Right Column - Milestones & Stats */}
              <div className="space-y-6">
                {/* Learning Stats */}
                <motion.div
                  className="shape-card bg-gradient-to-br from-shape-purple to-shape-pink p-6"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  <h2 className="font-bubble text-3xl text-primary-foreground mb-6 flex items-center gap-2">
                    <TrendingUp className="text-primary-foreground" />
                    This Week's Stats
                  </h2>
                  
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center bg-white/20 backdrop-blur rounded-xl p-4">
                      <Calendar className="mx-auto mb-2 text-primary-foreground" size={32} />
                      <p className="font-bubble text-3xl text-primary-foreground">{totalSessionsThisWeek}</p>
                      <p className="font-nunito text-sm text-primary-foreground/80">Sessions</p>
                    </div>
                    
                    <div className="text-center bg-white/20 backdrop-blur rounded-xl p-4">
                      <Target className="mx-auto mb-2 text-primary-foreground" size={32} />
                      <p className="font-bubble text-3xl text-primary-foreground">{averageAccuracy}%</p>
                      <p className="font-nunito text-sm text-primary-foreground/80">Accuracy</p>
                    </div>
                    
                    <div className="text-center bg-white/20 backdrop-blur rounded-xl p-4">
                      <Award className="mx-auto mb-2 text-primary-foreground" size={32} />
                      <p className="font-bubble text-2xl text-primary-foreground capitalize">{favoriteShape}</p>
                      <p className="font-nunito text-sm text-primary-foreground/80">Favorite</p>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => this.updateStats(
                      totalSessionsThisWeek + 1,
                      Math.min(100, averageAccuracy + 5),
                      favoriteShape
                    )}
                    className="w-full mt-4 bg-white text-shape-purple px-6 py-3 rounded-full font-bubble text-lg"
                  >
                    Log Today's Session
                  </button>
                </motion.div>
                
                {/* Milestones */}
                <motion.div
                  className="shape-card bg-card p-6"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <h2 className="font-bubble text-3xl text-foreground mb-4 flex items-center gap-2">
                    <Award className="text-shape-yellow" />
                    Milestones ({completedMilestones}/{milestones.length})
                  </h2>
                  
                  <div className="space-y-3">
                    {milestones.map((milestone, index) => (
                      <motion.button
                        key={milestone.id}
                        onClick={() => this.toggleMilestone(milestone.id)}
                        className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                          milestone.completed
                            ? "bg-shape-yellow/10 border-shape-yellow"
                            : "bg-muted/50 border-border hover:border-primary"
                        }`}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <div className="flex items-start gap-3">
                          <CheckCircle
                            size={24}
                            className={milestone.completed ? "text-shape-yellow fill-shape-yellow mt-1" : "text-muted-foreground mt-1"}
                          />
                          
                          <div className="flex-1">
                            <p className={`font-nunito text-lg ${
                              milestone.completed ? "text-foreground font-bold" : "text-foreground"
                            }`}>
                              {milestone.text}
                            </p>
                            {milestone.completed && milestone.date && (
                              <p className="text-sm text-muted-foreground mt-1">
                                Achieved on {milestone.date}
                              </p>
                            )}
                          </div>
                          
                          {milestone.completed && (
                            <span className="text-2xl">🏆</span>
                          )}
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }
}

export default ProgressTracker;