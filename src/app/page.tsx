import InnerWrapper from '@/components/inner-wrapper';
import TaskForm from '@/components/forms/task-form';
import DynamicForm from '@/components/forms/dynamic-form';

const Home = () => {
    return (
        <main>
            <div className="max-w-3xl w-full mx-auto flex flex-col space-y-4 rounded-2xl md:my-4 my-2">
                <InnerWrapper>
                    <TaskForm />
                </InnerWrapper>
                <DynamicForm />
            </div>
        </main>
    );
};

export default Home;
