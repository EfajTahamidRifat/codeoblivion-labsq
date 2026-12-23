// DELETE THIS LINE TO START
#[derive(Debug, PartialEq)]
pub struct Config {
    pub file: String,
    pub count: u32,
    pub verbose: bool,
}

pub fn parse(_args: &[String]) -> Result<Config, String> {
    todo!()
}
