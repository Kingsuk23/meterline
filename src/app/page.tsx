import InnerWrapper from '@/components/inner-wrapper';
import OuterWrapper from '@/components/outer-wrapper';
import TaskForm from '@/components/forms/task-form';

const Home = () => {
    return (
        <main>
            <OuterWrapper>
                <InnerWrapper>
                    <TaskForm />
                </InnerWrapper>
            </OuterWrapper>
        </main>
    );
};

export default Home;
