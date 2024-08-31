export const getSuspender = <T>(promise: Promise<T>) => {

    let state = 'pending'
    let response: T | unknown

    const suspender = promise.then(
        (res) => {
            state = 'success'
            response = res
        },
        (err) => {
            state = 'error'
            response = err
        }
    )

    const read = () => {
        switch (state) {
            case 'pending':
                throw suspender
            case 'error':
                throw response
            default:
                return response
        }
    }

    return { read }
}