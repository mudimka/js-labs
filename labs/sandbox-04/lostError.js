// Упражнение 7
async function throwErr() {
    throw new Error('Unexpected error');
}

if (process.argv[2] === 'fix') {
    try {
        await throwErr();
    }
    catch (error) {
        console.error('Cannot start: ', error.message)
        process.exitCode = 1
    }
}
else {
    throwErr();
    setTimeout(() => console.log('later'), 100); // это скипнем
}


process.on('exit', (code) => {
    console.log('Код выхода:', code);
});

