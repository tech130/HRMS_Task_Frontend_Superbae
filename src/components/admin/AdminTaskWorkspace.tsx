import { useSearchParams } from "react-router-dom";
import JiraProjectView from "./JiraProjectView";

const TASK_TABS = ["trello", "list", "submitted", "review", "completed", "schedule", "board", "summary", "calendar", "backlog"] as const;
type TaskTab = typeof TASK_TABS[number];

export default function AdminTaskWorkspace() {
    const [searchParams] = useSearchParams();
    const requestedTab = searchParams.get("tab");
    const initialTab: TaskTab = TASK_TABS.includes(requestedTab as TaskTab)
        ? requestedTab as TaskTab
        : "summary";
    const requestedTaskId = Number(searchParams.get("task"));
    const initialTaskId = Number.isInteger(requestedTaskId) && requestedTaskId > 0 ? requestedTaskId : null;
    const interTeamView = searchParams.get("mode") === "interteam";

    return (
        <JiraProjectView
            project={{ project_name: "", department: "" }}
            department={{ name: "" }}
            userRole="admin"
            mode={interTeamView ? "interteam" : null}
            interTeamView={interTeamView}
            initialTab={initialTab}
            initialTaskId={initialTaskId}
            resetTabOnMount
            customTitle="Task Workspace"
        />
    );
}
