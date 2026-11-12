# shiplog

Writes a changelog from your git history.

    shiplog --since v1.3.0 > CHANGELOG.md

It groups commits by the tag that first contains them and by the kind of change
(Added, Fixed, Changed), read from the first word of the subject.

`--since <tag>` starts the changelog at that tag.
