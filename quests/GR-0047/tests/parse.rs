use args::{parse, Config};

fn run(text: &str) -> Result<Config, String> {
    parse(&text.split_whitespace().map(String::from).collect::<Vec<_>>())
}

fn config(file: &str, count: u32, verbose: bool) -> Result<Config, String> {
    Ok(Config { file: file.into(), count, verbose })
}

#[test]
fn good_input() {
    assert_eq!(run("a.txt"), config("a.txt", 1, false));
    assert_eq!(run("--verbose --count 3 a.txt"), config("a.txt", 3, true));
    assert_eq!(run("a.txt -n 7 -v"), config("a.txt", 7, true));
}

#[test]
fn bad_input_gives_a_message() {
    for text in ["", "-v", "a.txt b.txt", "a.txt --count", "a.txt --count x", "a.txt --count 0", "a.txt --count -2", "a.txt --nope", "a.txt -x"] {
        match run(text) {
            Err(message) => assert!(!message.trim().is_empty(), "empty message for {text:?}"),
            Ok(c) => panic!("{text:?} should fail but gave {c:?}"),
        }
    }
}
