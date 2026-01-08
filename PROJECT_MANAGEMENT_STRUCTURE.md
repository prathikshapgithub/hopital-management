# Jira-like Project Management Tool - Folder Structure

## 📁 Recommended Folder Structure

```
university/
├── backend/
│   ├── models/
│   │   ├── projectManagement/
│   │   │   ├── Project.js              # Project model
│   │   │   ├── Issue.js                # Issue/Ticket model (like Jira issues)
│   │   │   ├── Sprint.js               # Sprint model
│   │   │   ├── Epic.js                 # Epic model
│   │   │   ├── Story.js                # User Story model
│   │   │   ├── Task.js                 # Task model
│   │   │   ├── Bug.js                  # Bug model
│   │   │   ├── SubTask.js              # Sub-task model
│   │   │   ├── Comment.js              # Issue comments
│   │   │   ├── Attachment.js           # File attachments
│   │   │   ├── Workflow.js             # Workflow definitions
│   │   │   ├── WorkflowTransition.js   # Workflow transitions
│   │   │   ├── Board.js                # Kanban/Scrum boards
│   │   │   ├── Column.js               # Board columns
│   │   │   ├── Filter.js               # Saved filters
│   │   │   ├── Dashboard.js            # Dashboard configurations
│   │   │   ├── Widget.js               # Dashboard widgets
│   │   │   ├── Report.js               # Reports
│   │   │   ├── TimeTracking.js         # Time tracking
│   │   │   ├── Label.js                # Labels/Tags
│   │   │   ├── Component.js            # Project components
│   │   │   ├── Version.js              # Project versions
│   │   │   ├── Release.js              # Release management
│   │   │   ├── Backlog.js              # Product backlog
│   │   │   └── Notification.js         # Notifications
│   │   └── ... (existing models)
│   │
│   ├── controllers/
│   │   ├── projectManagement/
│   │   │   ├── ProjectController.js
│   │   │   ├── IssueController.js
│   │   │   ├── SprintController.js
│   │   │   ├── EpicController.js
│   │   │   ├── StoryController.js
│   │   │   ├── TaskController.js
│   │   │   ├── BugController.js
│   │   │   ├── CommentController.js
│   │   │   ├── AttachmentController.js
│   │   │   ├── WorkflowController.js
│   │   │   ├── BoardController.js
│   │   │   ├── FilterController.js
│   │   │   ├── DashboardController.js
│   │   │   ├── ReportController.js
│   │   │   ├── TimeTrackingController.js
│   │   │   ├── LabelController.js
│   │   │   ├── ComponentController.js
│   │   │   ├── VersionController.js
│   │   │   ├── ReleaseController.js
│   │   │   ├── BacklogController.js
│   │   │   └── NotificationController.js
│   │   └── ... (existing controllers)
│   │
│   ├── routes/
│   │   ├── projectManagement/
│   │   │   ├── projectRoutes.js
│   │   │   ├── issueRoutes.js
│   │   │   ├── sprintRoutes.js
│   │   │   ├── epicRoutes.js
│   │   │   ├── storyRoutes.js
│   │   │   ├── taskRoutes.js
│   │   │   ├── bugRoutes.js
│   │   │   ├── commentRoutes.js
│   │   │   ├── attachmentRoutes.js
│   │   │   ├── workflowRoutes.js
│   │   │   ├── boardRoutes.js
│   │   │   ├── filterRoutes.js
│   │   │   ├── dashboardRoutes.js
│   │   │   ├── reportRoutes.js
│   │   │   ├── timeTrackingRoutes.js
│   │   │   ├── labelRoutes.js
│   │   │   ├── componentRoutes.js
│   │   │   ├── versionRoutes.js
│   │   │   ├── releaseRoutes.js
│   │   │   ├── backlogRoutes.js
│   │   │   └── notificationRoutes.js
│   │   └── ... (existing routes)
│   │
│   ├── utils/
│   │   ├── projectManagement/
│   │   │   ├── issueNumberGenerator.js  # Generate issue keys (PROJ-123)
│   │   │   ├── workflowEngine.js        # Workflow execution engine
│   │   │   ├── notificationService.js   # Email/Slack notifications
│   │   │   ├── timeTrackingService.js   # Time tracking calculations
│   │   │   ├── reportGenerator.js       # Generate reports
│   │   │   ├── searchService.js         # Advanced search functionality
│   │   │   ├── permissionService.js     # Permission checking
│   │   │   ├── auditService.js          # Audit logging
│   │   │   ├── importExportService.js   # Import/Export functionality
│   │   │   └── webhookService.js        # Webhook management
│   │   └── ... (existing utils)
│   │
│   ├── middleware/
│   │   ├── projectManagement/
│   │   │   ├── projectAuth.js           # Project access middleware
│   │   │   ├── issuePermission.js       # Issue permission middleware
│   │   │   ├── workflowValidation.js    # Workflow validation
│   │   │   └── rateLimiting.js          # API rate limiting
│   │   └── ... (existing middleware)
│   │
│   └── services/
│       ├── projectManagement/
│       │   ├── emailService.js          # Email notifications
│       │   ├── slackService.js          # Slack integration
│       │   ├── gitService.js            # Git integration
│       │   ├── calendarService.js       # Calendar integration
│       │   └── fileStorageService.js    # File storage (AWS S3, etc.)
│       └── ... (existing services)
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ProjectManagement/
│   │   │   │   ├── Dashboard/
│   │   │   │   │   ├── Dashboard.js
│   │   │   │   │   ├── DashboardWidgets/
│   │   │   │   │   │   ├── IssueSummaryWidget.js
│   │   │   │   │   │   ├── SprintProgressWidget.js
│   │   │   │   │   │   ├── BurndownChartWidget.js
│   │   │   │   │   │   ├── VelocityChartWidget.js
│   │   │   │   │   │   └── RecentActivityWidget.js
│   │   │   │   │   └── DashboardSettings.js
│   │   │   │   │
│   │   │   │   ├── Projects/
│   │   │   │   │   ├── ProjectList.js
│   │   │   │   │   ├── ProjectCard.js
│   │   │   │   │   ├── ProjectForm.js
│   │   │   │   │   ├── ProjectDetails.js
│   │   │   │   │   ├── ProjectSettings.js
│   │   │   │   │   └── ProjectMembers.js
│   │   │   │   │
│   │   │   │   ├── Issues/
│   │   │   │   │   ├── IssueList.js
│   │   │   │   │   ├── IssueCard.js
│   │   │   │   │   ├── IssueForm.js
│   │   │   │   │   ├── IssueDetails.js
│   │   │   │   │   ├── IssueModal.js
│   │   │   │   │   ├── IssueFilters.js
│   │   │   │   │   ├── IssueSearch.js
│   │   │   │   │   ├── IssueHistory.js
│   │   │   │   │   ├── IssueAttachments.js
│   │   │   │   │   └── IssueComments.js
│   │   │   │   │
│   │   │   │   ├── Boards/
│   │   │   │   │   ├── KanbanBoard.js
│   │   │   │   │   ├── ScrumBoard.js
│   │   │   │   │   ├── BoardColumn.js
│   │   │   │   │   ├── BoardCard.js
│   │   │   │   │   ├── BoardSettings.js
│   │   │   │   │   └── BoardFilters.js
│   │   │   │   │
│   │   │   │   ├── Sprints/
│   │   │   │   │   ├── SprintList.js
│   │   │   │   │   ├── SprintForm.js
│   │   │   │   │   ├── SprintDetails.js
│   │   │   │   │   ├── SprintPlanning.js
│   │   │   │   │   ├── SprintBacklog.js
│   │   │   │   │   └── SprintRetrospective.js
│   │   │   │   │
│   │   │   │   ├── Epics/
│   │   │   │   │   ├── EpicList.js
│   │   │   │   │   ├── EpicForm.js
│   │   │   │   │   ├── EpicDetails.js
│   │   │   │   │   └── EpicRoadmap.js
│   │   │   │   │
│   │   │   │   ├── Stories/
│   │   │   │   │   ├── StoryList.js
│   │   │   │   │   ├── StoryForm.js
│   │   │   │   │   ├── StoryDetails.js
│   │   │   │   │   └── StoryEstimation.js
│   │   │   │   │
│   │   │   │   ├── Tasks/
│   │   │   │   │   ├── TaskList.js
│   │   │   │   │   ├── TaskForm.js
│   │   │   │   │   ├── TaskDetails.js
│   │   │   │   │   └── TaskDependencies.js
│   │   │   │   │
│   │   │   │   ├── Bugs/
│   │   │   │   │   ├── BugList.js
│   │   │   │   │   ├── BugForm.js
│   │   │   │   │   ├── BugDetails.js
│   │   │   │   │   └── BugReporter.js
│   │   │   │   │
│   │   │   │   ├── Workflows/
│   │   │   │   │   ├── WorkflowDesigner.js
│   │   │   │   │   ├── WorkflowList.js
│   │   │   │   │   ├── WorkflowForm.js
│   │   │   │   │   └── WorkflowTransitions.js
│   │   │   │   │
│   │   │   │   ├── Reports/
│   │   │   │   │   ├── ReportList.js
│   │   │   │   │   ├── VelocityReport.js
│   │   │   │   │   ├── BurndownReport.js
│   │   │   │   │   ├── SprintReport.js
│   │   │   │   │   ├── TimeTrackingReport.js
│   │   │   │   │   └── CustomReport.js
│   │   │   │   │
│   │   │   │   ├── TimeTracking/
│   │   │   │   │   ├── TimeTracker.js
│   │   │   │   │   ├── TimeEntryForm.js
│   │   │   │   │   ├── TimeLog.js
│   │   │   │   │   └── TimeReport.js
│   │   │   │   │
│   │   │   │   ├── Filters/
│   │   │   │   │   ├── FilterBuilder.js
│   │   │   │   │   ├── SavedFilters.js
│   │   │   │   │   ├── FilterForm.js
│   │   │   │   │   └── FilterShare.js
│   │   │   │   │
│   │   │   │   ├── Notifications/
│   │   │   │   │   ├── NotificationCenter.js
│   │   │   │   │   ├── NotificationSettings.js
│   │   │   │   │   └── NotificationPreferences.js
│   │   │   │   │
│   │   │   │   ├── Search/
│   │   │   │   │   ├── GlobalSearch.js
│   │   │   │   │   ├── AdvancedSearch.js
│   │   │   │   │   ├── SearchResults.js
│   │   │   │   │   └── SearchFilters.js
│   │   │   │   │
│   │   │   │   ├── Settings/
│   │   │   │   │   ├── ProjectSettings.js
│   │   │   │   │   ├── UserSettings.js
│   │   │   │   │   ├── WorkflowSettings.js
│   │   │   │   │   ├── NotificationSettings.js
│   │   │   │   │   └── IntegrationSettings.js
│   │   │   │   │
│   │   │   │   ├── Common/
│   │   │   │   │   ├── IssueTypeIcon.js
│   │   │   │   │   ├── PriorityBadge.js
│   │   │   │   │   ├── StatusBadge.js
│   │   │   │   │   ├── UserAvatar.js
│   │   │   │   │   ├── DatePicker.js
│   │   │   │   │   ├── RichTextEditor.js
│   │   │   │   │   ├── FileUpload.js
│   │   │   │   │   ├── DragAndDrop.js
│   │   │   │   │   └── LoadingSpinner.js
│   │   │   │   │
│   │   │   │   └── Modals/
│   │   │   │       ├── CreateIssueModal.js
│   │   │   │       ├── EditIssueModal.js
│   │   │   │       ├── DeleteConfirmationModal.js
│   │   │   │       ├── BulkEditModal.js
│   │   │   │       ├── ImportModal.js
│   │   │   │       └── ExportModal.js
│   │   │   │
│   │   │   └── ... (existing components)
│   │   │
│   │   ├── apis/
│   │   │   ├── projectManagementApi.js
│   │   │   ├── issueApi.js
│   │   │   ├── sprintApi.js
│   │   │   ├── boardApi.js
│   │   │   ├── reportApi.js
│   │   │   └── ... (existing APIs)
│   │   │
│   │   ├── hooks/
│   │   │   ├── useProject.js
│   │   │   ├── useIssue.js
│   │   │   ├── useSprint.js
│   │   │   ├── useBoard.js
│   │   │   ├── useTimeTracking.js
│   │   │   └── ... (existing hooks)
│   │   │
│   │   ├── context/
│   │   │   ├── ProjectContext.js
│   │   │   ├── IssueContext.js
│   │   │   ├── SprintContext.js
│   │   │   └── ... (existing context)
│   │   │
│   │   ├── utils/
│   │   │   ├── projectManagement/
│   │   │   │   ├── issueUtils.js
│   │   │   │   ├── sprintUtils.js
│   │   │   │   ├── boardUtils.js
│   │   │   │   ├── dateUtils.js
│   │   │   │   ├── validationUtils.js
│   │   │   │   └── formatters.js
│   │   │   └── ... (existing utils)
│   │   │
│   │   └── styles/
│   │       ├── projectManagement/
│   │       │   ├── Dashboard.css
│   │       │   ├── Board.css
│   │       │   ├── Issue.css
│   │       │   ├── Sprint.css
│   │       │   └── Reports.css
│   │       └── ... (existing styles)
│   │
│   └── public/
│       ├── projectManagement/
│       │   ├── icons/
│       │   │   ├── issue-types/
│       │   │   ├── priorities/
│       │   │   └── statuses/
│       │   └── templates/
│       └── ... (existing public files)
```

## 🏗️ Core Models Structure

### 1. **Project Model**
```javascript
{
  key: "PROJ",           // Project key (PROJ-123)
  name: "Project Name",
  description: "Project description",
  lead: ObjectId,        // Project lead
  members: [ObjectId],   // Team members
  components: [ObjectId], // Project components
  versions: [ObjectId],  // Project versions
  settings: {
    issueTypes: ["Story", "Task", "Bug"],
    workflows: [ObjectId],
    permissions: {...}
  }
}
```

### 2. **Issue Model**
```javascript
{
  key: "PROJ-123",       // Issue key
  summary: "Issue title",
  description: "Issue description",
  issueType: "Story",    // Story, Task, Bug, Epic
  priority: "Medium",    // Low, Medium, High, Critical
  status: "To Do",       // Workflow status
  assignee: ObjectId,
  reporter: ObjectId,
  project: ObjectId,
  sprint: ObjectId,
  epic: ObjectId,
  parent: ObjectId,      // For sub-tasks
  labels: [String],
  components: [ObjectId],
  versions: [ObjectId],
  timeTracking: {
    originalEstimate: 3600,  // seconds
    timeSpent: 1800,
    remainingEstimate: 1800
  },
  comments: [ObjectId],
  attachments: [ObjectId],
  history: [{
    field: String,
    oldValue: String,
    newValue: String,
    changedBy: ObjectId,
    changedAt: Date
  }]
}
```

### 3. **Sprint Model**
```javascript
{
  name: "Sprint 1",
  project: ObjectId,
  startDate: Date,
  endDate: Date,
  goal: "Sprint goal",
  status: "Active",      // Future, Active, Closed
  issues: [ObjectId],
  velocity: Number,
  burndown: [{
    date: Date,
    remainingPoints: Number
  }]
}
```

### 4. **Board Model**
```javascript
{
  name: "Development Board",
  type: "Kanban",        // Kanban, Scrum
  project: ObjectId,
  columns: [{
    name: "To Do",
    status: "To Do",
    order: 1,
    wipLimit: 5
  }],
  filters: [ObjectId],
  settings: {
    showSubTasks: true,
    showEpics: true,
    quickFilters: [...]
  }
}
```

## 🔌 API Endpoints Structure

### Projects
- `GET /api/projects` - List projects
- `POST /api/projects` - Create project
- `GET /api/projects/:key` - Get project details
- `PUT /api/projects/:key` - Update project
- `DELETE /api/projects/:key` - Delete project

### Issues
- `GET /api/issues` - List issues (with filters)
- `POST /api/issues` - Create issue
- `GET /api/issues/:key` - Get issue details
- `PUT /api/issues/:key` - Update issue
- `DELETE /api/issues/:key` - Delete issue
- `POST /api/issues/:key/transitions` - Change issue status
- `POST /api/issues/:key/comments` - Add comment
- `POST /api/issues/:key/attachments` - Add attachment

### Sprints
- `GET /api/projects/:key/sprints` - List sprints
- `POST /api/projects/:key/sprints` - Create sprint
- `GET /api/sprints/:id` - Get sprint details
- `PUT /api/sprints/:id` - Update sprint
- `POST /api/sprints/:id/start` - Start sprint
- `POST /api/sprints/:id/complete` - Complete sprint

### Boards
- `GET /api/boards` - List boards
- `POST /api/boards` - Create board
- `GET /api/boards/:id` - Get board details
- `PUT /api/boards/:id` - Update board
- `GET /api/boards/:id/issues` - Get board issues

## 🎯 Key Features to Implement

### 1. **Issue Management**
- Create, edit, delete issues
- Issue types (Story, Task, Bug, Epic)
- Priority levels
- Status workflows
- Assignees and watchers
- Comments and attachments

### 2. **Project Management**
- Project creation and settings
- Team management
- Components and versions
- Project permissions

### 3. **Agile Boards**
- Kanban board
- Scrum board
- Sprint planning
- Backlog management
- Burndown charts

### 4. **Time Tracking**
- Log time on issues
- Time reports
- Velocity tracking
- Estimation tools

### 5. **Reports & Analytics**
- Velocity reports
- Burndown charts
- Sprint reports
- Custom reports
- Export functionality

### 6. **Search & Filters**
- Global search
- Advanced filters
- Saved filters
- JQL-like query language

### 7. **Notifications**
- Email notifications
- In-app notifications
- Webhook integrations
- Custom notification rules

### 8. **Integrations**
- Git integration
- Slack integration
- Calendar integration
- API webhooks

This structure provides a solid foundation for building a Jira-like project management tool that can scale with your needs! 