import './App.css'
import {useState, useEffect} from 'react';
import AthleteProfile from './Components/AthleteProfile/AthleteProfile.tsx';
import MetricDashboard from "./Components/MetricDashboard/MetricDashboard.tsx";
import ActivityList from "./Components/ActivityList/ActivityList.tsx";
import {getActivities} from "./Apis/StravaApi.tsx";
import type {SummaryActivity} from "./Apis/StravaApi.tsx";

function App() {
    const [activities, setActivities] = useState<SummaryActivity[]>([]);
    
    useEffect(() => {
        (async () => {
            const activityData = await getActivities();
            setActivities(activityData);
        })();
    }, []);

    return (
        <>
            <h1 className="main-title">Strava "pReMiUM"</h1>
            <AthleteProfile/>
            <div className="main-content">
                <div className="page-section">
                    <ActivityList activities={activities}/>
                </div>
                <div className="page-section">
                    <MetricDashboard activities={activities}/>
                </div>
            </div>
        </>
    )
}

export default App
