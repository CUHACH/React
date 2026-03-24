
import  Logo  from '../../components/logo/logo';

export default function PageNotFound() {
    return (
        <div className="page page--gray page--not-found">
            <main className="page__main page__main--not-found">
                <div className="container">
                    <Logo />
                    <section className="not-found">
                        <h1 className="not-found__title">404. Страница не найдена</h1>
                        <p className="not-found__text">
                            Ты зашёл не в тот район, по которому мы тебя ждали. Вернись на <a href="/">главную страницу</a> и попробуй ещё раз.
                        </p>
                    </section>
                </div>
            </main>
        </div>
    )
}
